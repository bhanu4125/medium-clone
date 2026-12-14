'use client';

import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, AlertCircle, X } from 'lucide-react';
import { useToastStore } from '@/stores/useToastStore';
import { cn } from '@/lib/cn';

export function ToastContainer() {
  const toasts = useToastStore((state) => state.toasts);
  const dismissToast = useToastStore((state) => state.dismissToast);

  useEffect(() => {
    if (toasts.length === 0) return;
    const timers = toasts.map((t) => setTimeout(() => dismissToast(t.id), 3500));
    return () => {
      timers.forEach(clearTimeout);
    };
  }, [toasts, dismissToast]);

  return (
    <div
      aria-live="polite"
      className="fixed bottom-5 right-5 z-50 flex flex-col gap-2"
    >
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            className={cn(
              'flex items-center gap-2.5 rounded-lg border px-4 py-2.5 text-sm shadow-lg',
              toast.variant === 'error'
                ? 'border-red-500/40 bg-red-950/90 text-red-100'
                : 'border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--text-primary)]',
            )}
          >
            {toast.variant === 'success' ? (
              <CheckCircle2 className="h-4 w-4 text-[#1A8917]" />
            ) : null}
            {toast.variant === 'error' ? (
              <AlertCircle className="h-4 w-4 text-red-400" />
            ) : null}
            <span>{toast.message}</span>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              aria-label="Dismiss notification"
              className="ml-2 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}

