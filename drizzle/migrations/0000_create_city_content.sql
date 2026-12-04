CREATE TABLE public.barrios (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), nombre text NOT NULL UNIQUE, descripcion text, ambiente text, centro_salud text, centro_civico text, ubicacion text, latitud double precision, longitud double precision, transporte text, etiquetas text, fuente text, fecha_revision date, created_at timestamptz NOT NULL DEFAULT now());
CREATE TABLE public.lugares (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), nombre text NOT NULL UNIQUE, tipo text, barrio_id uuid REFERENCES public.barrios(id) ON DELETE SET NULL, direccion text, horario text, web text, latitud double precision, longitud double precision, fuente text, fecha_revision date, created_at timestamptz NOT NULL DEFAULT now());
CREATE INDEX ON public.lugares(barrio_id);
CREATE TABLE public.tramites (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), orden integer, nombre text NOT NULL UNIQUE, tramite_previo_id uuid REFERENCES public.tramites(id) ON DELETE SET NULL, para_quien text, organismo text, como_se_pide text, que_llevar text, si_vienes_de_otro_pais text, enlace_oficial text, fuente text, fecha_revision date, created_at timestamptz NOT NULL DEFAULT now());
CREATE INDEX ON public.tramites(tramite_previo_id);
CREATE TABLE public.planes (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), titulo text NOT NULL, descripcion text, categorias text[] NOT NULL DEFAULT '{}', zona_id uuid REFERENCES public.barrios(id) ON DELETE SET NULL, precio text, ideal_conocer_gente boolean NOT NULL DEFAULT false, se_repite_cada_semana boolean NOT NULL DEFAULT false, formatos text[] NOT NULL DEFAULT '{}', lugar_id uuid REFERENCES public.lugares(id) ON DELETE SET NULL, espacio text, fuente text, fecha_revision date, created_at timestamptz NOT NULL DEFAULT now());
CREATE INDEX ON public.planes(zona_id); CREATE INDEX ON public.planes(lugar_id);
CREATE TABLE public.cosas_de_aqui (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), tipo text, titulo text NOT NULL, texto text, fuente text, fecha_revision date, created_at timestamptz NOT NULL DEFAULT now());
CREATE TABLE public.actividades (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), id_origen text NOT NULL UNIQUE, titulo text NOT NULL, tipo text, desde date, hasta date, lugar_agenda text, lugar_id uuid REFERENCES public.lugares(id) ON DELETE SET NULL, barrio_id uuid REFERENCES public.barrios(id) ON DELETE SET NULL, precio text, edad text, enlace text, latitud double precision, longitud double precision, estado text NOT NULL DEFAULT 'Por revisar' CHECK (estado IN ('Publicada','Por revisar')), fuente text, fecha_revision date, created_at timestamptz NOT NULL DEFAULT now());
CREATE INDEX ON public.actividades(lugar_id); CREATE INDEX ON public.actividades(barrio_id);
DO $$ DECLARE t text; BEGIN
FOREACH t IN ARRAY ARRAY['barrios','lugares','tramites','planes','cosas_de_aqui','actividades'] LOOP
 EXECUTE format('GRANT SELECT ON public.%I TO anon, authenticated', t);
 EXECUTE format('GRANT INSERT, UPDATE, DELETE ON public.%I TO authenticated', t);
 EXECUTE format('GRANT ALL ON public.%I TO service_role', t);
 EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY', t);
 EXECUTE format('CREATE POLICY "Todos leen" ON public.%I FOR SELECT TO anon, authenticated USING (true)', t);
 EXECUTE format('CREATE POLICY "Admins crean" ON public.%I FOR INSERT TO authenticated WITH CHECK ((select public.has_role((select auth.uid()), ''admin'')))', t);
 EXECUTE format('CREATE POLICY "Admins editan" ON public.%I FOR UPDATE TO authenticated USING ((select public.has_role((select auth.uid()), ''admin''))) WITH CHECK ((select public.has_role((select auth.uid()), ''admin'')))', t);
 EXECUTE format('CREATE POLICY "Admins borran" ON public.%I FOR DELETE TO authenticated USING ((select public.has_role((select auth.uid()), ''admin'')))', t);
END LOOP; END $$;