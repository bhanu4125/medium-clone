'use client';

import { Sparkles } from 'lucide-react';
import { Button } from '@/components/ui';
import { useAuthStore } from '@/stores/useAuthStore';
import { useShellStore } from '@/stores/useShellStore';

interface PaywallGateProps {
  onUnlock?: () => void;
}

export function PaywallGate({ onUnlock }: PaywallGateProps) {
  const user = useAuthStore((s) => s.user);
  const setUser = useAuthStore((s) => s.setUser);
  const openAuthModal = useShellStore((s) => s.openAuthModal);

  if (user && user.membershipTier !== 'FREE') {
    return null;
  }

  const handleInstantUnlock = () => {
    if (!user) {
      openAuthModal('signup');
      return;
    }
    setUser({ ...user, membershipTier: 'MEMBER' });
    onUnlock?.();
  };

  return (
    <div
      role="region"
      aria-label="Member-only paywall"
      className="relative -mt-16 border-t border-[var(--border-hairline)] bg-gradient-to-b from-transparent via-[var(--bg-primary)]/95 to-[var(--bg-primary)] pt-16 pb-8 text-center"
    >
      <div className="mx-auto max-w-md rounded-2xl border border-[#FFC017]/40 bg-[var(--bg-elevated)] p-6 shadow-xl">
        <Sparkles className="mx-auto h-6 w-6 fill-[#FFC017] text-[#FFC017]" />
        <h3 className="mt-3 font-serif text-2xl font-bold">
          Read the rest of this story with a free trial
        </h3>
        <p className="mt-2 text-xs text-[var(--text-secondary)]">
          Become a Medium Member to unlock unlimited access and support independent writers.
        </p>
        <Button variant="gold" className="mt-4 w-full" onClick={handleInstantUnlock}>
          Unlock with 1-Click Demo Membership
        </Button>
      </div>
    </div>
  );
}
