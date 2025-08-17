// ========================================
// 3. SUPABASE CLIENT CONFIGURATION
// ========================================
// File: src/_lib/supabase/browser-client.ts

import { createBrowserClient } from '@supabase/auth-helpers-nextjs';
import type { Database } from '../types';

export const createClient = () =>
  createBrowserClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

// Singleton instance
let browserClient: ReturnType<typeof createClient>;

export const supabase = () => {
  if (!browserClient) {
    browserClient = createClient();
  }
  return browserClient;
};
