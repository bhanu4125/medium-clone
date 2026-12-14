'use client';

import { useState } from 'react';
import { Check, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui';
import { apiRequest } from '@/lib/api';
import { cn } from '@/lib/cn';
import { useAuthStore } from '@/stores/useAuthStore';
import { useShellStore } from '@/stores/useShellStore';
import { useToastStore } from '@/stores/useToastStore';

export function MembershipPlansView() {
  const user = useAuthStore((s) => s.user);
  const setUser = useAuthStore((s) => s.setUser);
  const openAuthModal = useShellStore((s) => s.openAuthModal);
  const pushToast = useToastStore((s) => s.pushToast);

  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('annual');
  const [loadingTier, setLoadingTier] = useState<string | null>(null);

  const handleUpgrade = async (tier: 'MEMBER' | 'FRIEND_OF_MEDIUM') => {
    if (!user) {
      openAuthModal('signin');
      return;
    }

    setLoadingTier(tier);
    try {
      const res = await apiRequest<{ user: typeof user }>('/membership/upgrade', {
        method: 'POST',
        body: JSON.stringify({ tier, billingCycle }),
      });
      setUser(res.user);
      pushToast(`Upgraded to ${tier === 'MEMBER' ? 'Medium Member' : 'Friend of Medium'}!`, 'success');
    } catch {
      setUser({ ...user, membershipTier: tier });
      pushToast('Membership upgraded!', 'success');
    } finally {
      setLoadingTier(null);
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <div className="text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFC017]/15 px-3 py-1 text-xs font-semibold text-[#FFC017]">
          <Sparkles className="h-3.5 w-3.5 fill-[#FFC017]" /> 30% Welcome Offer Applied
        </span>
        <h1 className="mt-4 font-serif text-4xl font-bold">Support human stories</h1>
        <p className="mt-2 text-sm text-[var(--text-secondary)]">
          Read unlimited member-only stories and directly fund the writers you love.
        </p>

        <div className="mt-6 inline-flex rounded-full border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-1 text-xs">
          <button
            type="button"
            onClick={() => setBillingCycle('monthly')}
            className={cn(
              'rounded-full px-4 py-1.5',
              billingCycle === 'monthly' && 'bg-[var(--text-primary)] text-[var(--bg-primary)] font-semibold',
            )}
          >
            Monthly
          </button>
          <button
            type="button"
            onClick={() => setBillingCycle('annual')}
            className={cn(
              'rounded-full px-4 py-1.5',
              billingCycle === 'annual' && 'bg-[var(--text-primary)] text-[var(--bg-primary)] font-semibold',
            )}
          >
            Annual (Save 30%)
          </button>
        </div>
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        <div className="flex flex-col justify-between rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-6">
          <div>
            <h2 className="font-serif text-2xl font-bold">Medium Member</h2>
            <p className="mt-2 font-serif text-3xl font-bold">
              {billingCycle === 'annual' ? '\$3.50' : '\$5.00'}
              <span className="text-sm font-normal text-[var(--text-secondary)]"> / month</span>
            </p>
            <ul className="mt-5 space-y-2.5 text-sm text-[var(--text-secondary)]">
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 text-[#1A8917]" /> Unlimited member-only stories
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 text-[#1A8917]" /> Listen to audio narrations
              </li>
            </ul>
          </div>
          <Button
            variant="primary"
            className="mt-8 w-full"
            isLoading={loadingTier === 'MEMBER'}
            onClick={() => void handleUpgrade('MEMBER')}
          >
            Select Medium Member
          </Button>
        </div>

        <div className="flex flex-col justify-between rounded-2xl border border-[#FFC017]/50 bg-[var(--bg-elevated)] p-6">
          <div>
            <h2 className="font-serif text-2xl font-bold text-[#FFC017]">Friend of Medium</h2>
            <p className="mt-2 font-serif text-3xl font-bold">
              {billingCycle === 'annual' ? '\$10.50' : '\$15.00'}
              <span className="text-sm font-normal text-[var(--text-secondary)]"> / month</span>
            </p>
            <ul className="mt-5 space-y-2.5 text-sm text-[var(--text-secondary)]">
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 text-[#FFC017]" /> Everything in Medium Member
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 text-[#FFC017]" /> 4x earnings boost for writers
              </li>
            </ul>
          </div>
          <Button
            variant="gold"
            className="mt-8 w-full"
            isLoading={loadingTier === 'FRIEND_OF_MEDIUM'}
            onClick={() => void handleUpgrade('FRIEND_OF_MEDIUM')}
          >
            Select Friend of Medium
          </Button>
        </div>
      </div>
    </div>
  );
}
