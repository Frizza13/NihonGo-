import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const rawUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const rawAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

function isValidSupabaseConfig(url?: string, key?: string): boolean {
  if (!url || !key) return false;
  try {
    const parsed = new URL(url.trim());
    return (parsed.protocol === 'https:' || parsed.protocol === 'http:') && key.trim().length > 10;
  } catch {
    return false;
  }
}

export const isSupabaseConfigured = isValidSupabaseConfig(rawUrl, rawAnonKey);

if (!isSupabaseConfigured) {
  console.warn(
    '[NihonGo!] VITE_SUPABASE_URL atau VITE_SUPABASE_ANON_KEY belum dikonfigurasi/tidak valid. Aplikasi berjalan dalam Mode Tamu lokal.',
  );
}

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(rawUrl!.trim(), rawAnonKey!.trim(), {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    })
  : null;
