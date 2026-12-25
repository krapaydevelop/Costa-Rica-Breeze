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
      admin_audit_logs: {
        Row: { action: string; actor_email: string | null; actor_user_id: string | null; created_at: string; entity_id: string | null; entity_type: string | null; id: string; ip_hash: string | null; metadata: Json }
        Insert: { action: string; actor_email?: string | null; actor_user_id?: string | null; created_at?: string; entity_id?: string | null; entity_type?: string | null; id?: string; ip_hash?: string | null; metadata?: Json }
        Update: { action?: string; actor_email?: string | null; actor_user_id?: string | null; created_at?: string; entity_id?: string | null; entity_type?: string | null; id?: string; ip_hash?: string | null; metadata?: Json }
        Relationships: []
      }
      audit_logs: {
        Row: {
          action: string
          created_at: string
          entity_id: string | null
          entity_type: string
          id: string
          new_values: Json | null
          old_values: Json | null
          user_id: string | null
        }
        Insert: {
          action: string
          created_at?: string
          entity_id?: string | null
          entity_type: string
          id?: string
          new_values?: Json | null
          old_values?: Json | null
          user_id?: string | null
        }
        Update: {
          action?: string
          created_at?: string
          entity_id?: string | null
          entity_type?: string
          id?: string
          new_values?: Json | null
          old_values?: Json | null
          user_id?: string | null
        }
        Relationships: []
      }
      login_attempts: {
        Row: { created_at: string; email_hash: string; id: number; ip_hash: string; success: boolean; user_agent: string | null }
        Insert: { created_at?: string; email_hash: string; id?: number; ip_hash: string; success?: boolean; user_agent?: string | null }
        Update: { created_at?: string; email_hash?: string; id?: number; ip_hash?: string; success?: boolean; user_agent?: string | null }
        Relationships: []
      }
      login_locks: {
        Row: { fail_count: number; ip_hash: string; locked_until: string | null; updated_at: string; window_started_at: string }
        Insert: { fail_count?: number; ip_hash: string; locked_until?: string | null; updated_at?: string; window_started_at?: string }
        Update: { fail_count?: number; ip_hash?: string; locked_until?: string | null; updated_at?: string; window_started_at?: string }
        Relationships: []
      }
      whatsapp_outbox: {
        Row: { attempts: number; created_at: string; id: string; idempotency_key: string; last_error: string | null; message_body: string; next_attempt_at: string; provider_message_id: string | null; recipient_phone: string; status: string; updated_at: string }
        Insert: { attempts?: number; created_at?: string; id?: string; idempotency_key: string; last_error?: string | null; message_body: string; next_attempt_at?: string; provider_message_id?: string | null; recipient_phone: string; status?: string; updated_at?: string }
        Update: { attempts?: number; created_at?: string; id?: string; idempotency_key?: string; last_error?: string | null; message_body?: string; next_attempt_at?: string; provider_message_id?: string | null; recipient_phone?: string; status?: string; updated_at?: string }
        Relationships: []
      }
      updates: {
        Row: { author_user_id: string | null; body: string; category: string; cover_image: string | null; created_at: string; excerpt: string | null; expires_at: string | null; id: string; pinned: boolean; published_at: string | null; slug: string; status: string; title: string; updated_at: string }
        Insert: { author_user_id?: string | null; body: string; category?: string; cover_image?: string | null; created_at?: string; excerpt?: string | null; expires_at?: string | null; id?: string; pinned?: boolean; published_at?: string | null; slug: string; status?: string; title: string; updated_at?: string }
        Update: { author_user_id?: string | null; body?: string; category?: string; cover_image?: string | null; created_at?: string; excerpt?: string | null; expires_at?: string | null; id?: string; pinned?: boolean; published_at?: string | null; slug?: string; status?: string; title?: string; updated_at?: string }
        Relationships: []
      }
      bookings: {
        Row: {
          assigned_to: string | null
          booking_type: string
          budget: number | null
          created_at: string
          customer_message: string | null
          customer_name: string
          dedupe_hash: string | null
          department_id: string | null
          email: string | null
          event_id: string | null
          id: string
          internal_notes: string | null
          party_size: number | null
          phone: string
          reference_number: string
          requested_date: string | null
          requested_time: string | null
          service_id: string | null
          status: string
          updated_at: string
          vehicle_category: string | null
        }
        Insert: {
          assigned_to?: string | null
          booking_type: string
          budget?: number | null
          created_at?: string
          customer_message?: string | null
          customer_name: string
          dedupe_hash?: string | null
          department_id?: string | null
          email?: string | null
          event_id?: string | null
          id?: string
          internal_notes?: string | null
          party_size?: number | null
          phone: string
          reference_number?: string
          requested_date?: string | null
          requested_time?: string | null
          service_id?: string | null
          status?: string
          updated_at?: string
          vehicle_category?: string | null
        }
        Update: {
          assigned_to?: string | null
          booking_type?: string
          budget?: number | null
          created_at?: string
          customer_message?: string | null
          customer_name?: string
          dedupe_hash?: string | null
          department_id?: string | null
          email?: string | null
          event_id?: string | null
          id?: string
          internal_notes?: string | null
          party_size?: number | null
          phone?: string
          reference_number?: string
          requested_date?: string | null
          requested_time?: string | null
          service_id?: string | null
          status?: string
          updated_at?: string
          vehicle_category?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "bookings_assigned_to_fkey"
            columns: ["assigned_to"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bookings_department_id_fkey"
            columns: ["department_id"]
            isOneToOne: false
            referencedRelation: "departments"
            referencedColumns: ["id"]
          },
        ]
      }
      departments: {
        Row: {
          created_at: string
          description: string | null
          display_order: number
          hero_image: string | null
          id: string
          name: string
          published: boolean
          slug: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          description?: string | null
          display_order?: number
          hero_image?: string | null
          id?: string
          name: string
          published?: boolean
          slug: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          display_order?: number
          hero_image?: string | null
          id?: string
          name?: string
          published?: boolean
          slug?: string
          updated_at?: string
        }
        Relationships: []
      }
      enquiries: {
        Row: {
          assigned_to: string | null
          created_at: string
          customer_name: string
          dedupe_hash: string | null
          department_id: string | null
          email: string | null
          id: string
          internal_notes: string | null
          message: string
          phone: string
          reference_number: string
          status: string
          subject: string | null
          updated_at: string
        }
        Insert: {
          assigned_to?: string | null
          created_at?: string
          customer_name: string
          dedupe_hash?: string | null
          department_id?: string | null
          email?: string | null
          id?: string
          internal_notes?: string | null
          message: string
          phone: string
          reference_number?: string
          status?: string
          subject?: string | null
          updated_at?: string
        }
        Update: {
          assigned_to?: string | null
          created_at?: string
          customer_name?: string
          dedupe_hash?: string | null
          department_id?: string | null
          email?: string | null
          id?: string
          internal_notes?: string | null
          message?: string
          phone?: string
          reference_number?: string
          status?: string
          subject?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "enquiries_assigned_to_fkey"
            columns: ["assigned_to"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "enquiries_department_id_fkey"
            columns: ["department_id"]
            isOneToOne: false
            referencedRelation: "departments"
            referencedColumns: ["id"]
          },
        ]
      }
      events: {
        Row: {
          booking_contact: string | null
          category: string | null
          created_at: string
          description: string | null
          end_time: string | null
          event_date: string
          event_status: string
          id: string
          poster_url: string | null
          published: boolean
          slug: string
          start_time: string | null
          ticket_information: string | null
          title: string
          updated_at: string
          venue_details: string | null
        }
        Insert: {
          booking_contact?: string | null
          category?: string | null
          created_at?: string
          description?: string | null
          end_time?: string | null
          event_date: string
          event_status?: string
          id?: string
          poster_url?: string | null
          published?: boolean
          slug: string
          start_time?: string | null
          ticket_information?: string | null
          title: string
          updated_at?: string
          venue_details?: string | null
        }
        Update: {
          booking_contact?: string | null
          category?: string | null
          created_at?: string
          description?: string | null
          end_time?: string | null
          event_date?: string
          event_status?: string
          id?: string
          poster_url?: string | null
          published?: boolean
          slug?: string
          start_time?: string | null
          ticket_information?: string | null
          title?: string
          updated_at?: string
          venue_details?: string | null
        }
        Relationships: []
      }
      faqs: {
        Row: {
          answer: string
          created_at: string
          department_id: string | null
          display_order: number
          id: string
          published: boolean
          question: string
          updated_at: string
        }
        Insert: {
          answer: string
          created_at?: string
          department_id?: string | null
          display_order?: number
          id?: string
          published?: boolean
          question: string
          updated_at?: string
        }
        Update: {
          answer?: string
          created_at?: string
          department_id?: string | null
          display_order?: number
          id?: string
          published?: boolean
          question?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "faqs_department_id_fkey"
            columns: ["department_id"]
            isOneToOne: false
            referencedRelation: "departments"
            referencedColumns: ["id"]
          },
        ]
      }
      gallery_images: {
        Row: {
          alt_text: string
          created_at: string
          department_id: string | null
          description: string | null
          display_order: number
          id: string
          image_url: string
          published: boolean
          title: string | null
          updated_at: string
        }
        Insert: {
          alt_text: string
          created_at?: string
          department_id?: string | null
          description?: string | null
          display_order?: number
          id?: string
          image_url: string
          published?: boolean
          title?: string | null
          updated_at?: string
        }
        Update: {
          alt_text?: string
          created_at?: string
          department_id?: string | null
          description?: string | null
          display_order?: number
          id?: string
          image_url?: string
          published?: boolean
          title?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "gallery_images_department_id_fkey"
            columns: ["department_id"]
            isOneToOne: false
            referencedRelation: "departments"
            referencedColumns: ["id"]
          },
        ]
      }
      menu_categories: {
        Row: {
          active: boolean
          created_at: string
          department_id: string
          description: string | null
          display_order: number
          id: string
          image: string | null
          name: string
          slug: string
          updated_at: string
        }
        Insert: {
          active?: boolean
          created_at?: string
          department_id: string
          description?: string | null
          display_order?: number
          id?: string
          image?: string | null
          name: string
          slug: string
          updated_at?: string
        }
        Update: {
          active?: boolean
          created_at?: string
          department_id?: string
          description?: string | null
          display_order?: number
          id?: string
          image?: string | null
          name?: string
          slug?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "menu_categories_department_id_fkey"
            columns: ["department_id"]
            isOneToOne: false
            referencedRelation: "departments"
            referencedColumns: ["id"]
          },
        ]
      }
      menu_items: {
        Row: {
          allergen_information: string | null
          availability: boolean
          category_id: string | null
          created_at: string
          currency: string
          department_id: string
          description: string | null
          dietary_information: string | null
          display_order: number
          featured: boolean
          id: string
          image_url: string | null
          name: string
          price: number
          published: boolean
          slug: string
          updated_at: string
        }
        Insert: {
          allergen_information?: string | null
          availability?: boolean
          category_id?: string | null
          created_at?: string
          currency?: string
          department_id: string
          description?: string | null
          dietary_information?: string | null
          display_order?: number
          featured?: boolean
          id?: string
          image_url?: string | null
          name: string
          price: number
          published?: boolean
          slug: string
          updated_at?: string
        }
        Update: {
          allergen_information?: string | null
          availability?: boolean
          category_id?: string | null
          created_at?: string
          currency?: string
          department_id?: string
          description?: string | null
          dietary_information?: string | null
          display_order?: number
          featured?: boolean
          id?: string
          image_url?: string | null
          name?: string
          price?: number
          published?: boolean
          slug?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "menu_items_department_id_category_id_fkey"
            columns: ["department_id", "category_id"]
            isOneToOne: false
            referencedRelation: "menu_categories"
            referencedColumns: ["department_id", "id"]
          },
        ]
      }
      profiles: {
        Row: {
          active: boolean
          created_at: string
          department_id: string | null
          email: string | null
          full_name: string | null
          id: string
          role: string
          updated_at: string
        }
        Insert: {
          active?: boolean
          created_at?: string
          department_id?: string | null
          email?: string | null
          full_name?: string | null
          id: string
          role?: string
          updated_at?: string
        }
        Update: {
          active?: boolean
          created_at?: string
          department_id?: string | null
          email?: string | null
          full_name?: string | null
          id?: string
          role?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "profiles_department_id_fkey"
            columns: ["department_id"]
            isOneToOne: false
            referencedRelation: "departments"
            referencedColumns: ["id"]
          },
        ]
      }
      promotions: {
        Row: {
          created_at: string
          department_id: string | null
          description: string | null
          end_date: string | null
          id: string
          image_url: string | null
          published: boolean
          start_date: string
          status: string
          title: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          department_id?: string | null
          description?: string | null
          end_date?: string | null
          id?: string
          image_url?: string | null
          published?: boolean
          start_date: string
          status?: string
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          department_id?: string | null
          description?: string | null
          end_date?: string | null
          id?: string
          image_url?: string | null
          published?: boolean
          start_date?: string
          status?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "promotions_department_id_fkey"
            columns: ["department_id"]
            isOneToOne: false
            referencedRelation: "departments"
            referencedColumns: ["id"]
          },
        ]
      }
      request_throttle: {
        Row: {
          count: number
          endpoint: string
          ip_hash: string
          minute_bucket: string
        }
        Insert: {
          count?: number
          endpoint: string
          ip_hash: string
          minute_bucket: string
        }
        Update: {
          count?: number
          endpoint?: string
          ip_hash?: string
          minute_bucket?: string
        }
        Relationships: []
      }
      service_categories: {
        Row: {
          active: boolean
          created_at: string
          department_id: string
          description: string | null
          display_order: number
          id: string
          name: string
          updated_at: string
        }
        Insert: {
          active?: boolean
          created_at?: string
          department_id: string
          description?: string | null
          display_order?: number
          id?: string
          name: string
          updated_at?: string
        }
        Update: {
          active?: boolean
          created_at?: string
          department_id?: string
          description?: string | null
          display_order?: number
          id?: string
          name?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "service_categories_department_id_fkey"
            columns: ["department_id"]
            isOneToOne: false
            referencedRelation: "departments"
            referencedColumns: ["id"]
          },
        ]
      }
      service_packages: {
        Row: {
          available: boolean
          created_at: string
          currency: string
          department_id: string
          description: string | null
          duration_minutes: number | null
          id: string
          image_url: string | null
          name: string
          price: number
          published: boolean
          updated_at: string
        }
        Insert: {
          available?: boolean
          created_at?: string
          currency?: string
          department_id: string
          description?: string | null
          duration_minutes?: number | null
          id?: string
          image_url?: string | null
          name: string
          price: number
          published?: boolean
          updated_at?: string
        }
        Update: {
          available?: boolean
          created_at?: string
          currency?: string
          department_id?: string
          description?: string | null
          duration_minutes?: number | null
          id?: string
          image_url?: string | null
          name?: string
          price?: number
          published?: boolean
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "service_packages_department_id_fkey"
            columns: ["department_id"]
            isOneToOne: false
            referencedRelation: "departments"
            referencedColumns: ["id"]
          },
        ]
      }
      services: {
        Row: {
          availability: boolean
          category_id: string | null
          created_at: string
          currency: string
          department_id: string
          description: string | null
          display_order: number
          duration_minutes: number | null
          id: string
          image_url: string | null
          name: string
          price: number
          published: boolean
          slug: string
          updated_at: string
        }
        Insert: {
          availability?: boolean
          category_id?: string | null
          created_at?: string
          currency?: string
          department_id: string
          description?: string | null
          display_order?: number
          duration_minutes?: number | null
          id?: string
          image_url?: string | null
          name: string
          price: number
          published?: boolean
          slug: string
          updated_at?: string
        }
        Update: {
          availability?: boolean
          category_id?: string | null
          created_at?: string
          currency?: string
          department_id?: string
          description?: string | null
          display_order?: number
          duration_minutes?: number | null
          id?: string
          image_url?: string | null
          name?: string
          price?: number
          published?: boolean
          slug?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "services_department_id_category_id_fkey"
            columns: ["department_id", "category_id"]
            isOneToOne: false
            referencedRelation: "service_categories"
            referencedColumns: ["department_id", "id"]
          },
        ]
      }
      site_settings_private: {
        Row: {
          contact_email: string | null
          id: number
          integration_config: Json
          updated_at: string
        }
        Insert: {
          contact_email?: string | null
          id: number
          integration_config?: Json
          updated_at?: string
        }
        Update: {
          contact_email?: string | null
          id?: number
          integration_config?: Json
          updated_at?: string
        }
        Relationships: []
      }
      site_settings_public: {
        Row: {
          address: string | null
          description: string | null
          display_name: string
          favicon_url: string | null
          hero_description: string | null
          hero_heading: string | null
          hero_images: Json
          id: number
          logo_url: string | null
          maps_url: string | null
          phone: string | null
          seo: Json
          socials: Json
          updated_at: string
          whatsapp: string | null
        }
        Insert: {
          address?: string | null
          description?: string | null
          display_name: string
          favicon_url?: string | null
          hero_description?: string | null
          hero_heading?: string | null
          hero_images?: Json
          id: number
          logo_url?: string | null
          maps_url?: string | null
          phone?: string | null
          seo?: Json
          socials?: Json
          updated_at?: string
          whatsapp?: string | null
        }
        Update: {
          address?: string | null
          description?: string | null
          display_name?: string
          favicon_url?: string | null
          hero_description?: string | null
          hero_heading?: string | null
          hero_images?: Json
          id?: number
          logo_url?: string | null
          maps_url?: string | null
          phone?: string | null
          seo?: Json
          socials?: Json
          updated_at?: string
          whatsapp?: string | null
        }
        Relationships: []
      }
    }
    Views: {
      admin_unified_pipeline: {
        Row: { assigned_to: string | null; created_at: string; department_id: string | null; email: string | null; id: string; message: string | null; name: string; notes: string | null; party_size: string | null; phone: string; preferred_date: string | null; preferred_time: string | null; record_type: string; service: string; status: string; updated_at: string }
        Relationships: []
      }
    }
    Functions: {
      check_login_allowed: { Args: { p_email_hash: string; p_ip_hash: string }; Returns: Json }
      claim_whatsapp_outbox: { Args: { p_id?: string | null; p_limit?: number }; Returns: Database["public"]["Tables"]["whatsapp_outbox"]["Row"][] }
      create_booking: { Args: { payload: Json }; Returns: Json }
      create_enquiry: { Args: { payload: Json }; Returns: Json }
      current_user_role: { Args: never; Returns: string }
      record_login_failure: { Args: { p_email_hash: string; p_ip_hash: string; p_user_agent?: string | null }; Returns: Json }
      record_login_success: { Args: { p_email_hash: string; p_ip_hash: string; p_user_agent?: string | null }; Returns: undefined }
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
