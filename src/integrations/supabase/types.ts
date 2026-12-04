export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.18"
  }
  public: {
    Tables: {
      actividades: {
        Row: {
          barrio_id: string | null
          created_at: string
          desde: string | null
          edad: string | null
          enlace: string | null
          estado: string
          fecha_revision: string | null
          fuente: string | null
          hasta: string | null
          id: string
          id_origen: string
          latitud: number | null
          longitud: number | null
          lugar_agenda: string | null
          lugar_id: string | null
          precio: string | null
          tipo: string | null
          titulo: string
        }
        ComputedFields: never
        Insert: {
          barrio_id?: string | null
          created_at?: string
          desde?: string | null
          edad?: string | null
          enlace?: string | null
          estado?: string
          fecha_revision?: string | null
          fuente?: string | null
          hasta?: string | null
          id?: string
          id_origen: string
          latitud?: number | null
          longitud?: number | null
          lugar_agenda?: string | null
          lugar_id?: string | null
          precio?: string | null
          tipo?: string | null
          titulo: string
        }
        Update: {
          barrio_id?: string | null
          created_at?: string
          desde?: string | null
          edad?: string | null
          enlace?: string | null
          estado?: string
          fecha_revision?: string | null
          fuente?: string | null
          hasta?: string | null
          id?: string
          id_origen?: string
          latitud?: number | null
          longitud?: number | null
          lugar_agenda?: string | null
          lugar_id?: string | null
          precio?: string | null
          tipo?: string | null
          titulo?: string
        }
        Relationships: [
          {
            foreignKeyName: "actividades_barrio_id_fkey"
            columns: ["barrio_id"]
            isOneToOne: false
            referencedRelation: "barrios"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "actividades_lugar_id_fkey"
            columns: ["lugar_id"]
            isOneToOne: false
            referencedRelation: "lugares"
            referencedColumns: ["id"]
          },
        ]
      }
      barrios: {
        Row: {
          ambiente: string | null
          centro_civico: string | null
          centro_salud: string | null
          created_at: string
          descripcion: string | null
          etiquetas: string | null
          fecha_revision: string | null
          fuente: string | null
          id: string
          latitud: number | null
          longitud: number | null
          nombre: string
          transporte: string | null
          ubicacion: string | null
        }
        ComputedFields: never
        Insert: {
          ambiente?: string | null
          centro_civico?: string | null
          centro_salud?: string | null
          created_at?: string
          descripcion?: string | null
          etiquetas?: string | null
          fecha_revision?: string | null
          fuente?: string | null
          id?: string
          latitud?: number | null
          longitud?: number | null
          nombre: string
          transporte?: string | null
          ubicacion?: string | null
        }
        Update: {
          ambiente?: string | null
          centro_civico?: string | null
          centro_salud?: string | null
          created_at?: string
          descripcion?: string | null
          etiquetas?: string | null
          fecha_revision?: string | null
          fuente?: string | null
          id?: string
          latitud?: number | null
          longitud?: number | null
          nombre?: string
          transporte?: string | null
          ubicacion?: string | null
        }
        Relationships: []
      }
      cosas_de_aqui: {
        Row: {
          created_at: string
          fecha_revision: string | null
          fuente: string | null
          id: string
          texto: string | null
          tipo: string | null
          titulo: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          fecha_revision?: string | null
          fuente?: string | null
          id?: string
          texto?: string | null
          tipo?: string | null
          titulo: string
        }
        Update: {
          created_at?: string
          fecha_revision?: string | null
          fuente?: string | null
          id?: string
          texto?: string | null
          tipo?: string | null
          titulo?: string
        }
        Relationships: []
      }
      demo_profiles: {
        Row: {
          arrival: string
          availability: string[]
          budget: string
          company: string
          created_at: string
          desired_activities: string[]
          goals: string[]
          interests: string[]
          is_fictional: boolean
          label: string
          neighborhood: string
          onboarding_completed: boolean
          origin: string
          sample_key: string
        }
        ComputedFields: never
        Insert: {
          arrival?: string
          availability?: string[]
          budget?: string
          company?: string
          created_at?: string
          desired_activities?: string[]
          goals?: string[]
          interests?: string[]
          is_fictional?: boolean
          label: string
          neighborhood?: string
          onboarding_completed?: boolean
          origin?: string
          sample_key: string
        }
        Update: {
          arrival?: string
          availability?: string[]
          budget?: string
          company?: string
          created_at?: string
          desired_activities?: string[]
          goals?: string[]
          interests?: string[]
          is_fictional?: boolean
          label?: string
          neighborhood?: string
          onboarding_completed?: boolean
          origin?: string
          sample_key?: string
        }
        Relationships: []
      }
      lugares: {
        Row: {
          barrio_id: string | null
          created_at: string
          direccion: string | null
          fecha_revision: string | null
          fuente: string | null
          horario: string | null
          id: string
          latitud: number | null
          longitud: number | null
          nombre: string
          tipo: string | null
          web: string | null
        }
        ComputedFields: never
        Insert: {
          barrio_id?: string | null
          created_at?: string
          direccion?: string | null
          fecha_revision?: string | null
          fuente?: string | null
          horario?: string | null
          id?: string
          latitud?: number | null
          longitud?: number | null
          nombre: string
          tipo?: string | null
          web?: string | null
        }
        Update: {
          barrio_id?: string | null
          created_at?: string
          direccion?: string | null
          fecha_revision?: string | null
          fuente?: string | null
          horario?: string | null
          id?: string
          latitud?: number | null
          longitud?: number | null
          nombre?: string
          tipo?: string | null
          web?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "lugares_barrio_id_fkey"
            columns: ["barrio_id"]
            isOneToOne: false
            referencedRelation: "barrios"
            referencedColumns: ["id"]
          },
        ]
      }
      planes: {
        Row: {
          categorias: string[]
          created_at: string
          descripcion: string | null
          espacio: string | null
          fecha_revision: string | null
          formatos: string[]
          fuente: string | null
          id: string
          ideal_conocer_gente: boolean
          lugar_id: string | null
          precio: string | null
          se_repite_cada_semana: boolean
          titulo: string
          zona_id: string | null
        }
        ComputedFields: never
        Insert: {
          categorias?: string[]
          created_at?: string
          descripcion?: string | null
          espacio?: string | null
          fecha_revision?: string | null
          formatos?: string[]
          fuente?: string | null
          id?: string
          ideal_conocer_gente?: boolean
          lugar_id?: string | null
          precio?: string | null
          se_repite_cada_semana?: boolean
          titulo: string
          zona_id?: string | null
        }
        Update: {
          categorias?: string[]
          created_at?: string
          descripcion?: string | null
          espacio?: string | null
          fecha_revision?: string | null
          formatos?: string[]
          fuente?: string | null
          id?: string
          ideal_conocer_gente?: boolean
          lugar_id?: string | null
          precio?: string | null
          se_repite_cada_semana?: boolean
          titulo?: string
          zona_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "planes_lugar_id_fkey"
            columns: ["lugar_id"]
            isOneToOne: false
            referencedRelation: "lugares"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "planes_zona_id_fkey"
            columns: ["zona_id"]
            isOneToOne: false
            referencedRelation: "barrios"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          age_range: string
          arrival: string
          availability: string[]
          budget: string
          company: string
          created_at: string
          desired_activities: string[]
          display_name: string
          goals: string[]
          interests: string[]
          neighborhood: string
          onboarding_completed: boolean
          origin: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          age_range?: string
          arrival?: string
          availability?: string[]
          budget?: string
          company?: string
          created_at?: string
          desired_activities?: string[]
          display_name?: string
          goals?: string[]
          interests?: string[]
          neighborhood?: string
          onboarding_completed?: boolean
          origin?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          age_range?: string
          arrival?: string
          availability?: string[]
          budget?: string
          company?: string
          created_at?: string
          desired_activities?: string[]
          display_name?: string
          goals?: string[]
          interests?: string[]
          neighborhood?: string
          onboarding_completed?: boolean
          origin?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      tramites: {
        Row: {
          como_se_pide: string | null
          created_at: string
          enlace_oficial: string | null
          fecha_revision: string | null
          fuente: string | null
          id: string
          nombre: string
          orden: number | null
          organismo: string | null
          para_quien: string | null
          que_llevar: string | null
          si_vienes_de_otro_pais: string | null
          tramite_previo_id: string | null
        }
        ComputedFields: never
        Insert: {
          como_se_pide?: string | null
          created_at?: string
          enlace_oficial?: string | null
          fecha_revision?: string | null
          fuente?: string | null
          id?: string
          nombre: string
          orden?: number | null
          organismo?: string | null
          para_quien?: string | null
          que_llevar?: string | null
          si_vienes_de_otro_pais?: string | null
          tramite_previo_id?: string | null
        }
        Update: {
          como_se_pide?: string | null
          created_at?: string
          enlace_oficial?: string | null
          fecha_revision?: string | null
          fuente?: string | null
          id?: string
          nombre?: string
          orden?: number | null
          organismo?: string | null
          para_quien?: string | null
          que_llevar?: string | null
          si_vienes_de_otro_pais?: string | null
          tramite_previo_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "tramites_tramite_previo_id_fkey"
            columns: ["tramite_previo_id"]
            isOneToOne: false
            referencedRelation: "tramites"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      set_city_administrator: {
        Args: { enabled: boolean; target_user: string }
        Returns: undefined
      }
    }
    Enums: {
      app_role: "admin" | "user"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "user"],
    },
  },
} as const
