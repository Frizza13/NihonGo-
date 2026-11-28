import { useEffect } from 'react';
import { useAppStore } from '@/stores/useAppStore';

export function ToastNotification() {
  const message = useAppStore((s) => s.toastMessage);
  const clearToast = useAppStore((s) => s.clearToast);

  useEffect(() => {
    if (!message) return;
    const timer = window.setTimeout(() => {
      clearToast();
    }, 2400);
    return () => window.clearTimeout(timer);
  }, [message, clearToast]);

  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed top-4 left-1/2 -translate-x-1/2 z-[60] bg-sumi text-rice text-xs font-semibold px-4 py-2.5 rounded-full shadow-lg whitespace-nowrap pointer-events-none screen-enter"
    >
      {message}
    </div>
  );
}
