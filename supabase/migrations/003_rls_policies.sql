// ============================================================
// 3. SUPABASE SQL SCHEMA
// ============================================================

// ========================================
// File: supabase/migrations/003_rls_policies.sql
// ========================================

-- Enable RLS on all tables
ALTER TABLE public.tenants ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;

-- Tenants policies
CREATE POLICY "Public can view tenant info"
    ON public.tenants FOR SELECT
    USING (true);

CREATE POLICY "Configurators can update tenant"
    ON public.tenants FOR UPDATE
    USING (public.is_configurator());

CREATE POLICY "Configurators can insert tenant"
    ON public.tenants FOR INSERT
    WITH CHECK (public.is_configurator());

-- Profiles policies
CREATE POLICY "Users can view own profile"
    ON public.profiles FOR SELECT
    USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
    ON public.profiles FOR UPDATE
    USING (auth.uid() = id);

CREATE POLICY "Public profiles viewable by members"
    ON public.profiles FOR SELECT
    USING (public.is_active_member());

-- Roles policies
CREATE POLICY "Roles viewable by authenticated users"
    ON public.roles FOR SELECT
    USING (auth.uid() IS NOT NULL);

-- User roles policies
CREATE POLICY "Users can view own roles"
    ON public.user_roles FOR SELECT
    USING (user_id = auth.uid());

CREATE POLICY "Admins can view all roles"
    ON public.user_roles FOR SELECT
    USING (
        public.is_configurator() OR
        public.has_role_key('config_admin') OR
        public.has_role_key('func_admin')
    );

CREATE POLICY "Admins can grant roles"
    ON public.user_roles FOR INSERT
    WITH CHECK (
        public.is_configurator() OR
        public.has_role_key('config_admin') OR
        public.has_role_key('func_admin')
    );

CREATE POLICY "Admins can revoke roles"
    ON public.user_roles FOR DELETE
    USING (
        public.is_configurator() OR
        public.has_role_key('config_admin') OR
        public.has_role_key('func_admin')
    );