// ============================================================
// 3. SUPABASE SQL SCHEMA
// ============================================================

// ========================================
// File: supabase/migrations/001_initial_schema.sql
// ========================================

-- Enable necessary extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Create tenants table (single association)
CREATE TABLE public.tenants (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    slug TEXT UNIQUE NOT NULL CHECK (slug ~ '^[a-z0-9-]+$'),
    name TEXT NOT NULL,
    primary_color TEXT DEFAULT '#3b82f6',
    secondary_color TEXT DEFAULT '#8b5cf6',
    accent_color TEXT DEFAULT '#ec4899',
    logo_url TEXT,
    background_url TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create profiles table
CREATE TABLE public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email TEXT UNIQUE NOT NULL,
    role TEXT DEFAULT 'member',
    full_name TEXT,
    phone TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create roles table
CREATE TABLE public.roles (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    key TEXT UNIQUE NOT NULL,
    name TEXT NOT NULL,
    description TEXT,
    permissions JSONB DEFAULT '{}',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create user_roles junction table
CREATE TABLE public.user_roles (
    user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
    role_id UUID REFERENCES public.roles(id) ON DELETE CASCADE,
    granted_at TIMESTAMPTZ DEFAULT NOW(),
    granted_by UUID REFERENCES public.profiles(id),
    PRIMARY KEY (user_id, role_id)
);

-- Insert default roles
INSERT INTO public.roles (key, name, description, permissions) VALUES
    ('configurator', 'Configurator', 'Super admin with all permissions', '{"all": true}'),
    ('config_admin', 'Technical Admin', 'Can manage technical settings', '{"branding": true, "settings": true}'),
    ('func_admin', 'Functional Admin', 'Can manage functional aspects', '{"branding": true, "members": true}'),
    ('president', 'President', 'Association president', '{"media": true, "events": true}'),
    ('vice_president', 'Vice President', 'Association VP', '{"media": true, "events": true}'),
    ('secretary', 'Secretary', 'Association secretary', '{"media": true, "announcements": true}'),
    ('joint_secretary', 'Joint Secretary', 'Assistant secretary', '{"media": true, "announcements": true}'),
    ('treasurer', 'Treasurer', 'Financial manager', '{"finance": true, "reports": true}'),
    ('member', 'Member', 'Regular member', '{"view": true}');

-- Create single tenant view
CREATE OR REPLACE VIEW public.v_single_tenant AS
SELECT * FROM public.tenants LIMIT 1;

-- Create trigger to ensure only one tenant
CREATE OR REPLACE FUNCTION public.ensure_single_tenant()
RETURNS TRIGGER AS $$
BEGIN
    IF (SELECT COUNT(*) FROM public.tenants) >= 1 THEN
        RAISE EXCEPTION 'Only one tenant allowed in single-association mode';
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER enforce_single_tenant
    BEFORE INSERT ON public.tenants
    FOR EACH ROW
    EXECUTE FUNCTION public.ensure_single_tenant();

-- Create updated_at trigger
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER set_updated_at
    BEFORE UPDATE ON public.tenants
    FOR EACH ROW
    EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER set_updated_at_profiles
    BEFORE UPDATE ON public.profiles
    FOR EACH ROW
    EXECUTE FUNCTION public.handle_updated_at();