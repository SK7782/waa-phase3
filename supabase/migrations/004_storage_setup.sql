// ============================================================
// 3. SUPABASE SQL SCHEMA
// ============================================================

// ========================================
// File: supabase/migrations/004_storage_setup.sql
// ========================================

-- Storage bucket policies
-- Note: These are configured in Supabase Dashboard

-- Create storage buckets (run in Supabase Dashboard)
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES 
    ('branding', 'branding', false, 10485760, ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/svg+xml']),
    ('photos', 'photos', false, 52428800, ARRAY['image/jpeg', 'image/png', 'image/webp']),
    ('videos', 'videos', false, 524288000, ARRAY['video/mp4', 'video/webm', 'video/quicktime']),
    ('public_thumbs', 'public_thumbs', false, 1048576, ARRAY['image/jpeg', 'image/png', 'image/webp']);

-- Storage policies for branding bucket
CREATE POLICY "Authenticated users can view branding"
    ON storage.objects FOR SELECT
    USING (bucket_id = 'branding' AND auth.uid() IS NOT NULL);

CREATE POLICY "Admins can upload branding"
    ON storage.objects FOR INSERT
    WITH CHECK (
        bucket_id = 'branding' AND (
            public.is_configurator() OR
            public.has_role_key('config_admin') OR
            public.has_role_key('func_admin')
        )
    );

CREATE POLICY "Admins can update branding"
    ON storage.objects FOR UPDATE
    USING (
        bucket_id = 'branding' AND (
            public.is_configurator() OR
            public.has_role_key('config_admin') OR
            public.has_role_key('func_admin')
        )
    );

CREATE POLICY "Admins can delete branding"
    ON storage.objects FOR DELETE
    USING (
        bucket_id = 'branding' AND (
            public.is_configurator() OR
            public.has_role_key('config_admin') OR
            public.has_role_key('func_admin')
        )
    );
