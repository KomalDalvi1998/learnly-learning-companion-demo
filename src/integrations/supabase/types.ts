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
    PostgrestVersion: "17.2"
  }
  public: {
    Tables: {
      ai_messages: {
        Row: {
          body: string
          child_id: string
          created_at: string
          id: string
          parent_id: string
          role: string
        }
        ComputedFields: never
        Insert: {
          body: string
          child_id: string
          created_at?: string
          id?: string
          parent_id: string
          role: string
        }
        Update: {
          body?: string
          child_id?: string
          created_at?: string
          id?: string
          parent_id?: string
          role?: string
        }
        Relationships: [
          {
            foreignKeyName: "ai_messages_child_id_fkey"
            columns: ["child_id"]
            isOneToOne: false
            referencedRelation: "children"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ai_messages_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_recommendations: {
        Row: {
          activity_id: string
          child_id: string
          created_at: string
          id: string
          parent_id: string
          status: string
          title: string
          why: string
        }
        ComputedFields: never
        Insert: {
          activity_id: string
          child_id: string
          created_at?: string
          id?: string
          parent_id: string
          status?: string
          title: string
          why?: string
        }
        Update: {
          activity_id?: string
          child_id?: string
          created_at?: string
          id?: string
          parent_id?: string
          status?: string
          title?: string
          why?: string
        }
        Relationships: [
          {
            foreignKeyName: "ai_recommendations_child_id_fkey"
            columns: ["child_id"]
            isOneToOne: false
            referencedRelation: "children"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ai_recommendations_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      assessment_attempts: {
        Row: {
          child_id: string
          created_at: string
          id: string
          parent_id: string
          payload: NonNullable<Json>
          test_id: string
        }
        ComputedFields: never
        Insert: {
          child_id: string
          created_at?: string
          id: string
          parent_id: string
          payload: NonNullable<Json>
          test_id: string
        }
        Update: {
          child_id?: string
          created_at?: string
          id?: string
          parent_id?: string
          payload?: NonNullable<Json>
          test_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "assessment_attempts_child_id_fkey"
            columns: ["child_id"]
            isOneToOne: false
            referencedRelation: "children"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "assessment_attempts_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      assessment_records: {
        Row: {
          child_id: string
          created_at: string
          id: string
          parent_id: string
          payload: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          child_id: string
          created_at?: string
          id: string
          parent_id: string
          payload: NonNullable<Json>
        }
        Update: {
          child_id?: string
          created_at?: string
          id?: string
          parent_id?: string
          payload?: NonNullable<Json>
        }
        Relationships: [
          {
            foreignKeyName: "assessment_records_child_id_fkey"
            columns: ["child_id"]
            isOneToOne: false
            referencedRelation: "children"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "assessment_records_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      child_profiles: {
        Row: {
          available_minutes: number | null
          child_id: string
          expectations: string
          experience: string
          involvement: string
          learning_profile: Json | null
          learning_styles: string[]
          materials: string[]
          onboarding_complete: boolean
          parent_id: string
          preferred_days: string[]
          subjects: string[]
          support_areas: string[]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          available_minutes?: number | null
          child_id: string
          expectations?: string
          experience?: string
          involvement?: string
          learning_profile?: Json | null
          learning_styles?: string[]
          materials?: string[]
          onboarding_complete?: boolean
          parent_id: string
          preferred_days?: string[]
          subjects?: string[]
          support_areas?: string[]
          updated_at?: string
        }
        Update: {
          available_minutes?: number | null
          child_id?: string
          expectations?: string
          experience?: string
          involvement?: string
          learning_profile?: Json | null
          learning_styles?: string[]
          materials?: string[]
          onboarding_complete?: boolean
          parent_id?: string
          preferred_days?: string[]
          subjects?: string[]
          support_areas?: string[]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "child_profiles_child_id_fkey"
            columns: ["child_id"]
            isOneToOne: true
            referencedRelation: "children"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "child_profiles_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      children: {
        Row: {
          created_at: string
          dob: string
          goals: string
          id: string
          interests: string[]
          languages: string[]
          name: string
          notes: string
          parent_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          dob: string
          goals?: string
          id?: string
          interests?: string[]
          languages?: string[]
          name: string
          notes?: string
          parent_id: string
        }
        Update: {
          created_at?: string
          dob?: string
          goals?: string
          id?: string
          interests?: string[]
          languages?: string[]
          name?: string
          notes?: string
          parent_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "children_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      generated_activities: {
        Row: {
          child_id: string
          created_at: string
          description: string
          id: string
          instructions: string
          language: string
          parent_id: string
          subject: string
          title: string
        }
        ComputedFields: never
        Insert: {
          child_id: string
          created_at?: string
          description?: string
          id?: string
          instructions?: string
          language?: string
          parent_id: string
          subject?: string
          title: string
        }
        Update: {
          child_id?: string
          created_at?: string
          description?: string
          id?: string
          instructions?: string
          language?: string
          parent_id?: string
          subject?: string
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "generated_activities_child_id_fkey"
            columns: ["child_id"]
            isOneToOne: false
            referencedRelation: "children"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "generated_activities_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      learning_events: {
        Row: {
          child_id: string
          created_at: string
          happened_on: string
          id: string
          kind: string
          note: string
          parent_id: string
          subject: string
          title: string
        }
        ComputedFields: never
        Insert: {
          child_id: string
          created_at?: string
          happened_on?: string
          id?: string
          kind?: string
          note?: string
          parent_id: string
          subject?: string
          title: string
        }
        Update: {
          child_id?: string
          created_at?: string
          happened_on?: string
          id?: string
          kind?: string
          note?: string
          parent_id?: string
          subject?: string
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "learning_events_child_id_fkey"
            columns: ["child_id"]
            isOneToOne: false
            referencedRelation: "children"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "learning_events_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      learning_paths: {
        Row: {
          child_id: string
          created_at: string
          id: string
          parent_id: string
          payload: NonNullable<Json>
          status: string
          summary: string
          title: string
        }
        ComputedFields: never
        Insert: {
          child_id: string
          created_at?: string
          id?: string
          parent_id: string
          payload?: NonNullable<Json>
          status?: string
          summary?: string
          title: string
        }
        Update: {
          child_id?: string
          created_at?: string
          id?: string
          parent_id?: string
          payload?: NonNullable<Json>
          status?: string
          summary?: string
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "learning_paths_child_id_fkey"
            columns: ["child_id"]
            isOneToOne: false
            referencedRelation: "children"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "learning_paths_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      plan_items: {
        Row: {
          activity_id: string
          child_id: string
          created_at: string
          day: number
          description: string | null
          difficulty: string | null
          domain: string | null
          estimated_minutes: number | null
          id: string
          instructions: string[] | null
          materials: string[] | null
          note: string
          objective: string | null
          parent_id: string
          parent_involvement: string | null
          planned_date: string | null
          status: string
          supervision_flag: boolean
          title: string | null
        }
        ComputedFields: never
        Insert: {
          activity_id: string
          child_id: string
          created_at?: string
          day: number
          description?: string | null
          difficulty?: string | null
          domain?: string | null
          estimated_minutes?: number | null
          id?: string
          instructions?: string[] | null
          materials?: string[] | null
          note?: string
          objective?: string | null
          parent_id: string
          parent_involvement?: string | null
          planned_date?: string | null
          status?: string
          supervision_flag?: boolean
          title?: string | null
        }
        Update: {
          activity_id?: string
          child_id?: string
          created_at?: string
          day?: number
          description?: string | null
          difficulty?: string | null
          domain?: string | null
          estimated_minutes?: number | null
          id?: string
          instructions?: string[] | null
          materials?: string[] | null
          note?: string
          objective?: string | null
          parent_id?: string
          parent_involvement?: string | null
          planned_date?: string | null
          status?: string
          supervision_flag?: boolean
          title?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "plan_items_child_id_fkey"
            columns: ["child_id"]
            isOneToOne: false
            referencedRelation: "children"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "plan_items_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          created_at: string
          full_name: string
          id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          full_name?: string
          id: string
        }
        Update: {
          created_at?: string
          full_name?: string
          id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      owns_child: { Args: { cid: string }; Returns: boolean }
    }
    Enums: {
      [_ in never]: never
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
    Enums: {},
  },
} as const
