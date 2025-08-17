// ========================================
// 4. TYPE DEFINITIONS
// ========================================
// File: src/_lib/types.ts

export interface Database {
  public: {
    Tables: {
      tenants: {
        Row: {
          id: string;
          slug: string;
          name: string;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database['public']['Tables']['tenants']['Row'], 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Database['public']['Tables']['tenants']['Insert']>;
      };
      profiles: {
        Row: {
          id: string;
          email: string;
          role: string;
          created_at: string;
        };
      };
    };
    Views: {
      v_single_tenant: {
        Row: Database['public']['Tables']['tenants']['Row'];
      };
    };
    Functions: {
      set_branding: {
        Args: {
          primary_color: string;
          secondary_color: string;
          accent_color: string;
          logo_url?: string;
          background_url?: string;
        };
        Returns: void;
      };
      is_configurator: {
        Args: Record<string, never>;
        Returns: boolean;
      };
      has_role_key: {
        Args: { role_key: string };
        Returns: boolean;
      };
    };
  };
}

export interface BrandingSettings {
  primary_color: string;
  secondary_color: string;
  accent_color: string;
  logo_url?: string;
  background_url?: string;
  updated_at: string;
}

export interface UserSession {
  user: {
    id: string;
    email: string;
  };
  accessToken: string;
}

export interface Tenant {
  id: string;
  slug: string;
  name: string;
  created_at: string;
}