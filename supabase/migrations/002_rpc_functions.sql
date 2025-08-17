// ============================================================
// 3. SUPABASE SQL SCHEMA
// ============================================================

// ========================================
// File: supabase/migrations/002_rpc_functions.sql
// ========================================

-- RPC: Set branding
CREATE OR REPLACE FUNCTION public.set_branding(
    primary_color TEXT,
    secondary_color TEXT,
    accent_color TEXT,
    logo_url TEXT DEFAULT NULL,
    background_url TEXT DEFAULT NULL
)
RETURNS VOID AS $$
BEGIN
    UPDATE public.tenants
    SET 
        primary_color = COALESCE(set_branding.primary_color, tenants.primary_color),
        secondary_color = COALESCE(set_branding.secondary_color, tenants.secondary_color),
        accent_color = COALESCE(set_branding.accent_color, tenants.accent_color),
        logo_url = COALESCE(set_branding.logo_url, tenants.logo_url),
        background_url = COALESCE(set_branding.background_url, tenants.background_url),
        updated_at = NOW()
    WHERE id = (SELECT id FROM public.v_single_tenant);
    
    IF NOT FOUND THEN
        RAISE EXCEPTION 'No tenant found to update branding';
    END IF;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- RPC: Check if user is configurator
CREATE OR REPLACE FUNCTION public.is_configurator()
RETURNS BOOLEAN AS $$
BEGIN
    RETURN EXISTS (
        SELECT 1 
        FROM public.user_roles ur
        JOIN public.roles r ON ur.role_id = r.id
        WHERE ur.user_id = auth.uid()
        AND r.key = 'configurator'
    );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- RPC: Check if user has specific role
CREATE OR REPLACE FUNCTION public.has_role_key(role_key TEXT)
RETURNS BOOLEAN AS $$
BEGIN
    RETURN EXISTS (
        SELECT 1 
        FROM public.user_roles ur
        JOIN public.roles r ON ur.role_id = r.id
        WHERE ur.user_id = auth.uid()
        AND r.key = role_key
    );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- RPC: Check if user can toggle membership
CREATE OR REPLACE FUNCTION public.allowed_to_toggle_membership(target_user_id UUID)
RETURNS BOOLEAN AS $$
BEGIN
    -- Configurators and admins can toggle membership
    RETURN (
        public.is_configurator() OR
        public.has_role_key('config_admin') OR
        public.has_role_key('func_admin')
    );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- RPC: Check if user is active member
CREATE OR REPLACE FUNCTION public.is_active_member()
RETURNS BOOLEAN AS $$
BEGIN
    RETURN EXISTS (
        SELECT 1 
        FROM public.profiles
        WHERE id = auth.uid()
        AND role != 'inactive'
    );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- RPC: Get singleton tenant
CREATE OR REPLACE FUNCTION public.singleton_tenant()
RETURNS SETOF public.tenants AS $$
BEGIN
    RETURN QUERY SELECT * FROM public.tenants LIMIT 1;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;