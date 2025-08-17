// ========================================
// 7. RLS/ROLE GUARDS
// ========================================
// File: src/_lib/rls.ts

import { createClient } from './supabase/server-client';
import { redirect } from 'next/navigation';

export async function requireConfiguratorOrAdmins() {
  const supabase = createClient();
  
  // Check authentication
  const { data: { user }, error: authError } = await supabase.auth.getUser();
  
  if (authError || !user) {
    redirect('/login');
  }
  
  // Check configurator role
  const { data: isConfig, error: configError } = await supabase.rpc('is_configurator');
  
  if (configError) {
    console.error('Error checking configurator status:', configError);
    redirect('/');
  }
  
  if (!isConfig) {
    // Check for admin roles
    const { data: isFuncAdmin } = await supabase.rpc('has_role_key', { role_key: 'func_admin' });
    const { data: isTechAdmin } = await supabase.rpc('has_role_key', { role_key: 'config_admin' });
    
    if (!isFuncAdmin && !isTechAdmin) {
      redirect('/access-denied');
    }
  }
  
  return user;
}

export async function checkUserRole(roleKey: string): Promise<boolean> {
  const supabase = createClient();
  
  const { data, error } = await supabase.rpc('has_role_key', { role_key: roleKey });
  
  if (error) {
    console.error(`Error checking role ${roleKey}:`, error);
    return false;
  }
  
  return data || false;
}