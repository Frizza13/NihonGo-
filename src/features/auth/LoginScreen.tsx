import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useNavigate } from 'react-router-dom';
import { NihonGoLogo } from '@/components/brand/NihonGoLogo';
import {
  checkGoogleOAuthAvailable,
  sendPasswordResetEmail,
  signInWithEmail,
  signInWithGoogleOAuth,
} from '@/services/auth/authService';
import { useAppStore } from '@/stores/useAppStore';

const loginSchema = z.object({
  email: z.string().trim().email('Format email tidak valid.'),
  password: z.string().min(8, 'Password minimal 8 karakter.'),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export function LoginScreen() {
  const navigate = useNavigate();
  const showToast = useAppStore((s) => s.showToast);

  const [authError, setAuthError] = useState<string | null>(null);
  const [infoMsg, setInfoMsg] = useState<string | null>(null);
  const [resetLoading, setResetLoading] = useState(false);

  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  });

  const onSubmit = async (values: LoginFormValues) => {
    setAuthError(null);
    setInfoMsg(null);
    const result = await signInWithEmail(values.email, values.password);
    if (result.errorMessage) {
      setAuthError(result.errorMessage);
      return;
    }
    showToast('ようこそ！Selamat datang kembali');
    navigate('/');
  };

  const handleForgotPassword = async () => {
    setAuthError(null);
    setInfoMsg(null);
    const email = getValues('email').trim();
    const parsed = z.string().email().safeParse(email);
    if (!parsed.success) {
      setAuthError('Masukkan email yang valid terlebih dahulu untuk reset password.');
      return;
    }
    setResetLoading(true);
    const res = await sendPasswordResetEmail(email);
    setResetLoading(false);
    if (res.errorMessage) {
      setAuthError(res.errorMessage);
      return;
    }
    setInfoMsg('Tautan reset password telah dikirim ke email Anda.');
  };

  const handleGoogleLogin = async () => {
    setAuthError(null);
    const available = await checkGoogleOAuthAvailable();
    if (!available) {
      setInfoMsg('Login Google segera hadir. Gunakan Email atau Mode Tamu.');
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
          Masuk Akun
        </span>
        <div className="w-11" />
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="w-full max-w-sm flex flex-col items-center my-auto py-6"
      >
        <NihonGoLogo variant="badge" />
        <h1 className="mt-4 text-xl font-extrabold text-sumi">Lanjutkan Belajarmu</h1>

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
            <label className="sr-only" htmlFor="login-email">
              Email
            </label>
            <input
              id="login-email"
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
            <label className="sr-only" htmlFor="login-pass">
              Password
            </label>
            <input
              id="login-pass"
              type="password"
              autoComplete="current-password"
              placeholder="PASSWORD"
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
            {isSubmitting ? 'MEMPROSES...' : 'MASUK'}
          </button>

          <button
            type="button"
            onClick={handleGoogleLogin}
            className="w-full min-h-[46px] py-3 rounded-full bg-rice border border-sand hover:border-vermilion text-sumi font-bold text-xs transition"
          >
            Masuk dengan Google
          </button>

          <div className="text-center">
            <button
              type="button"
              disabled={resetLoading}
              onClick={handleForgotPassword}
              className="min-h-[36px] text-xs font-semibold text-sumiMuted hover:text-torii underline underline-offset-4"
            >
              {resetLoading ? 'Mengirim tautan...' : 'Lupa password? Reset via email'}
            </button>
          </div>
        </div>
      </form>

      <p className="text-xs sm:text-sm text-sumiMuted mb-2">
        Belum punya akun?{' '}
        <button
          type="button"
          onClick={() => navigate('/register')}
          className="font-extrabold text-torii hover:underline min-h-[44px] inline-flex items-center"
        >
          Daftar sekarang
        </button>
      </p>
    </div>
  );
}
