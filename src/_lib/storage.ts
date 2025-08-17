// ========================================
// 6. STORAGE HELPERS
// ========================================
// File: src/_lib/storage.ts

import { supabase } from './supabase/browser-client';

export interface UploadResult {
  path: string;
  url: string;
}

export async function uploadBrandingFile(
  file: File,
  objectName: string
): Promise<UploadResult> {
  const client = supabase();
  
  // Validate file
  const maxSize = 10 * 1024 * 1024; // 10MB
  if (file.size > maxSize) {
    throw new Error('File size exceeds 10MB limit');
  }
  
  const allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/svg+xml'];
  if (!allowedTypes.includes(file.type)) {
    throw new Error('Invalid file type. Please upload an image file.');
  }
  
  // Upload to storage
  const { data, error } = await client.storage
    .from('branding')
    .upload(objectName, file, {
      cacheControl: '3600',
      upsert: true,
    });
    
  if (error) {
    throw new Error(`Upload failed: ${error.message}`);
  }
  
  // Get public URL
  const { data: urlData } = client.storage
    .from('branding')
    .getPublicUrl(objectName);
    
  return {
    path: data.path,
    url: urlData.publicUrl,
  };
}

export async function deleteFile(bucket: string, path: string): Promise<void> {
  const client = supabase();
  
  const { error } = await client.storage
    .from(bucket)
    .remove([path]);
    
  if (error) {
    throw new Error(`Delete failed: ${error.message}`);
  }
}