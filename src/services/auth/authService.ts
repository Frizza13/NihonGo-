import type { User } from '@supabase/supabase-js';
import { isSupabaseConfigured, supabase } from '@/lib/supabase/client';

export interface AuthResult {
  user: User | null;
  errorMessage: string | null;
  requiresEmailConfirmation?: boolean;
}

export function mapAuthErrorToIndonesian(message: string): string {
  const lower = message.toLowerCase();
  if (lower.includes('invalid login credentials')) {
    return 'Email atau password salah. Periksa kembali data masuk Anda.';
  }
  if (lower.includes('email not confirmed')) {
    return 'Email belum diverifikasi. Silakan cek kotak masuk email Anda.';
  }
  if (lower.includes('user already registered') || lower.includes('already been registered')) {
    return 'Email sudah terdaftar. Silakan masuk menggunakan akun tersebut.';
  }
  if (lower.includes('password should be at least') || lower.includes('weak_password')) {
    return 'Password minimal 8 karakter.';
  }
  if (lower.includes('invalid email') || lower.includes('unable to validate email')) {
    return 'Format email tidak valid.';
  }
  if (lower.includes('rate limit') || lower.includes('too many requests')) {
    return 'Terlalu banyak percobaan. Tunggu sebentar lalu coba lagi.';
  }
  if (lower.includes('provider is not enabled') || lower.includes('unsupported provider')) {
    return 'Login Google belum diaktifkan di server (segera hadir).';
  }
  return message || 'Terjadi kendala saat memproses otentikasi.';
}

export async function signInWithEmail(email: string, password: string): Promise<AuthResult> {
  if (!isSupabaseConfigured || !supabase) {
    return {
      user: null,
      errorMessage: 'Koneksi Supabase belum aktif. Anda tetap dapat belajar melalui Mode Tamu.',
    };
  }
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) {
    return { user: null, errorMessage: mapAuthErrorToIndonesian(error.message) };
  }
  return { user: data.user, errorMessage: null };
}

export async function signUpWithEmail(
  nama: string,
  email: string,
  password: string,
): Promise<AuthResult> {
  if (!isSupabaseConfigured || !supabase) {
    return {
      user: null,
      errorMessage: 'Koneksi Supabase belum aktif. Anda tetap dapat belajar melalui Mode Tamu.',
    };
  }
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        nama_tampilan: nama.trim(),
      },
    },
  });
  if (error) {
    return { user: null, errorMessage: mapAuthErrorToIndonesian(error.message) };
  }
  const needsConfirm = !data.session;
  return {
    user: data.user,
    errorMessage: null,
    requiresEmailConfirmation: needsConfirm,
  };
}

export async function sendPasswordResetEmail(email: string): Promise<{ errorMessage: string | null }> {
  if (!isSupabaseConfigured || !supabase) {
    return { errorMessage: 'Koneksi Supabase belum aktif.' };
  }
  const redirectTo =
    typeof window !== 'undefined' ? `${window.location.origin}/login` : undefined;
  const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo });
  if (error) {
    return { errorMessage: mapAuthErrorToIndonesian(error.message) };
  }
  return { errorMessage: null };
}

export async function checkGoogleOAuthAvailable(): Promise<boolean> {
  if (!isSupabaseConfigured) return false;
  return import.meta.env.VITE_ENABLE_GOOGLE_OAUTH === 'true';
}

export async function signInWithGoogleOAuth(): Promise<{ errorMessage: string | null }> {
  if (!isSupabaseConfigured || !supabase) {
    return { errorMessage: 'Login Google segera hadir. Gunakan Email atau Mode Tamu.' };
  }
  const redirectTo = typeof window !== 'undefined' ? `${window.location.origin}/` : undefined;
  const { error } = await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: { redirectTo },
  });
  if (error) {
    return { errorMessage: mapAuthErrorToIndonesian(error.message) };
  }
  return { errorMessage: null };
}

export async function signOutAccount(): Promise<void> {
  if (isSupabaseConfigured && supabase) {
    await supabase.auth.signOut();
  }
}
