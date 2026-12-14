'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { HandHeart } from 'lucide-react';
import { apiRequest } from '@/lib/api';
import { formatClapCount } from '@/lib/formatters';
import { cn } from '@/lib/cn';
import { useAuthStore } from '@/stores/useAuthStore';
import { useShellStore } from '@/stores/useShellStore';

interface MultiClapButtonProps {
  articleId: string;
  initialTotalClaps: number;
  onClapSuccess?: (delta: number) => void;
}

interface BurstParticle {
  id: number;
  label: string;
}

export function MultiClapButton({
  articleId,
  initialTotalClaps,
  onClapSuccess,
}: MultiClapButtonProps) {
  const user = useAuthStore((state) => state.user);
  const openAuthModal = useShellStore((state) => state.openAuthModal);

  const [totalClaps, setTotalClaps] = useState(initialTotalClaps);
  const [userClaps, setUserClaps] = useState(0);
  const [particles, setParticles] = useState<BurstParticle[]>([]);

  const handleClap = async () => {
    if (!user) {
      openAuthModal('signin');
      return;
    }

    if (userClaps >= 50) {
      return;
    }

    const nextUserClaps = Math.min(50, userClaps + 1);
    const particleId = Date.now() + Math.random();

    setUserClaps(nextUserClaps);
    setTotalClaps((prev) => prev + 1);
    onClapSuccess?.(1);

    setParticles((prev) => [
      ...prev.slice(-4),
      { id: particleId, label: `+${nextUserClaps}` },
    ]);

    setTimeout(() => {
      setParticles((prev) => prev.filter((p) => p.id !== particleId));
    }, 650);

    try {
      await apiRequest(`/articles/${articleId}/clap`, {
        method: 'POST',
        body: JSON.stringify({ increment: 1 }),
      });
    } catch {
      // Optimistic count stays responsive in offline/demo mode
    }
  };

  return (
    <div className="relative inline-flex items-center">
      <AnimatePresence>
        {particles.map((particle) => (
          <motion.span
            key={particle.id}
            initial={{ opacity: 0, y: 0, scale: 0.7 }}
            animate={{ opacity: 1, y: -26, scale: 1 }}
            exit={{ opacity: 0, y: -38 }}
            transition={{ type: 'spring', stiffness: 360, damping: 20 }}
            aria-hidden="true"
            className="pointer-events-none absolute -top-3 left-1 rounded-full bg-[#1A8917] px-1.5 py-0.5 text-[10px] font-bold text-white shadow"
          >
            {particle.label}
          </motion.span>
        ))}
      </AnimatePresence>

      <motion.button
        type="button"
        whileTap={{ scale: 1.2 }}
        transition={{ type: 'spring', stiffness: 500, damping: 18 }}
        onClick={handleClap}
        aria-label={`Clap for story (${totalClaps} claps)`}
        className={cn(
          'inline-flex items-center gap-1.5 text-xs transition-colors',
          userClaps > 0
            ? 'text-[#FFC017]'
            : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]',
        )}
      >
        <HandHeart className={cn('h-4 w-4', userClaps > 0 && 'fill-[#FFC017]/20')} />
        <span>{formatClapCount(totalClaps)}</span>
      </motion.button>
    </div>
  );
}

