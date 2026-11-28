import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useNavigate } from 'react-router-dom';
import { NihonGoLogo } from '@/components/brand/NihonGoLogo';
import {
  checkGoogleOAuthAvailable,
  signInWithGoogleOAuth,
  signUpWithEmail,
} from '@/services/auth/authService';
import { useAppStore } from '@/stores/useAppStore';

const registerSchema = z.object({
  name: z.string().trim().min(2, 'Nama akun minimal 2 karakter.'),
  email: z.string().trim().email('Format email tidak valid.'),
  password: z.string().min(8, 'Password minimal 8 karakter.'),
});

type RegisterFormValues = z.infer<typeof registerSchema>;

export function RegisterScreen() {
  const navigate = useNavigate();
  const showToast = useAppStore((s) => s.showToast);

  const [authError, setAuthError] = useState<string | null>(null);
  const [infoMsg, setInfoMsg] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: { name: '', email: '', password: '' },
  });

  const onSubmit = async (values: RegisterFormValues) => {
    setAuthError(null);
    setInfoMsg(null);
    const result = await signUpWithEmail(values.name, values.email, values.password);
    if (result.errorMessage) {
      setAuthError(result.errorMessage);
      return;
    }

    if (result.requiresEmailConfirmation) {
      setInfoMsg(
        'Akun dibuat! Silakan cek kotak masuk email Anda untuk konfirmasi sebelum masuk.',
      );
      return;
    }

    showToast(`🎉 Akun ${values.name} berhasil dibuat!`);
    navigate('/');
  };

  const handleGoogleRegister = async () => {
    setAuthError(null);
    const available = await checkGoogleOAuthAvailable();
    if (!available) {
      setInfoMsg('Daftar dengan Google segera hadir. Gunakan Email atau Mode Tamu.');
      return;
    }
    const res = await signInWithGoogleOAuth();
    if (res.errorMessage) {
      setAuthError(res.errorMessage);
    }
  };

  return (
    <div className="min-h-screen bg-jp-pattern-cream flex flex-col items-center justify-between p-6 sm:p-10 screen-enter pt-safe pb-safe">
      <div className="w-full max-w-md flex items-center justify-between">
        <button
          type="button"
          onClick={() => navigate('/welcome')}
          aria-label="Kembali"
          className="min-w-[44px] min-h-[44px] rounded-full bg-rice border border-sand flex items-center justify-center text-sumi font-bold text-sm hover:border-vermilion transition"
        >
          ←
        </button>
        <span className="text-xs font-extrabold uppercase tracking-wider text-sumiMuted">
          Daftar Akun Baru
        </span>
        <div className="w-11" />
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="w-full max-w-sm flex flex-col items-center my-auto py-6"
      >
        <NihonGoLogo variant="badge" />
        <h1 className="mt-4 text-xl font-extrabold text-sumi">Mulai Perjalanan N5–N1</h1>

        {authError && (
          <div
            role="alert"
            className="w-full mt-4 p-3 rounded-2xl bg-torii/10 border border-torii/40 text-torii text-xs font-semibold text-center"
          >
            {authError}
          </div>
        )}
        {infoMsg && (
          <div
            role="status"
            className="w-full mt-4 p-3 rounded-2xl bg-rice border border-sand text-sumi text-xs font-semibold text-center"
          >
            {infoMsg}
          </div>
        )}

        <div className="w-full mt-6 space-y-3">
          <div>
            <label className="sr-only" htmlFor="reg-name">
              Nama Akun
            </label>
            <input
              id="reg-name"
              type="text"
              autoComplete="name"
              placeholder="NAMA AKUN"
              {...register('name')}
              className="w-full min-h-[48px] px-5 py-3.5 rounded-full bg-rice border-2 border-sumi/20 focus:border-vermilion outline-none text-xs sm:text-sm font-bold text-sumi placeholder:text-sumiMuted/70 text-center transition"
            />
            {errors.name && (
              <p className="mt-1 text-[11px] font-semibold text-torii text-center">
                {errors.name.message}
              </p>
            )}
          </div>

          <div>
            <label className="sr-only" htmlFor="reg-email">
              Email
            </label>
            <input
              id="reg-email"
              type="email"
              autoComplete="email"
              placeholder="EMAIL"
              {...register('email')}
              className="w-full min-h-[48px] px-5 py-3.5 rounded-full bg-rice border-2 border-sumi/20 focus:border-vermilion outline-none text-xs sm:text-sm font-bold text-sumi placeholder:text-sumiMuted/70 text-center transition"
            />
            {errors.email && (
              <p className="mt-1 text-[11px] font-semibold text-torii text-center">
                {errors.email.message}
              </p>
            )}
          </div>

          <div>
            <label className="sr-only" htmlFor="reg-pass">
              Password
            </label>
            <input
              id="reg-pass"
              type="password"
              autoComplete="new-password"
              placeholder="PASSWORD (MIN. 8 KARAKTER)"
              {...register('password')}
              className="w-full min-h-[48px] px-5 py-3.5 rounded-full bg-rice border-2 border-sumi/20 focus:border-vermilion outline-none text-xs sm:text-sm font-bold text-sumi placeholder:text-sumiMuted/70 text-center transition"
            />
            {errors.password && (
              <p className="mt-1 text-[11px] font-semibold text-torii text-center">
                {errors.password.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full min-h-[48px] py-3.5 rounded-full bg-jp-gradient text-[#FFFDF9] font-extrabold text-sm tracking-wide shadow-md hover:opacity-95 disabled:opacity-60 transition"
          >
            {isSubmitting ? 'MENDAFTAR...' : 'DAFTAR'}
          </button>

          <button
            type="button"
            onClick={handleGoogleRegister}
            className="w-full min-h-[46px] py-3 rounded-full bg-rice border border-sand hover:border-vermilion text-sumi font-bold text-xs transition"
          >
            Daftar dengan Google
          </button>
        </div>
      </form>

      <p className="text-xs sm:text-sm text-sumiMuted mb-2">
        Sudah punya akun?{' '}
        <button
          type="button"
          onClick={() => navigate('/login')}
          className="font-extrabold text-torii hover:underline min-h-[44px] inline-flex items-center"
        >
          Masuk
        </button>
      </p>
    </div>
  );
}
