// ========================================
// 5. BRANDING HELPERS
// ========================================
// File: src/_lib/branding.ts

import { supabase } from './supabase/browser-client';
import { createClient } from './supabase/server-client';
import type { BrandingSettings } from './types';

export async function getBranding(): Promise<BrandingSettings | null> {
  const client = supabase();
  
  const { data, error } = await client
    .from('tenants')
    .select('primary_color, secondary_color, accent_color, logo_url, background_url, updated_at')
    .single();
    
  if (error) {
    console.error('Error fetching branding:', error);
    return null;
  }
  
  return data;
}

export async function getBrandingImageUrl(
  path: string,
  mode: 'public' | 'signed' = 'public'
): Promise<string> {
  const client = supabase();
  
  if (mode === 'public') {
    const { data } = client.storage.from('branding').getPublicUrl(path);
    return data.publicUrl;
  } else {
    // Server-side signed URL generation
    const ttl = parseInt(process.env.NEXT_PUBLIC_SIGNED_URL_TTL || '120');
    const { data, error } = await client.storage
      .from('branding')
      .createSignedUrl(path, ttl);
      
    if (error) {
      console.error('Error creating signed URL:', error);
      return '';
    }
    
    return data.signedUrl;
  }
}

export async function setBranding(payload: Omit<BrandingSettings, 'updated_at'>): Promise<void> {
  const client = supabase();
  
  const { error } = await client.rpc('set_branding', {
    primary_color: payload.primary_color,
    secondary_color: payload.secondary_color,
    accent_color: payload.accent_color,
    logo_url: payload.logo_url,
    background_url: payload.background_url,
  });
  
  if (error) {
    throw new Error(`Failed to save branding: ${error.message}`);
  }
}