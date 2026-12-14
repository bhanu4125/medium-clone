'use client';

import { Sparkles, X } from 'lucide-react';
import { useShellStore } from '@/stores/useShellStore';

export function WelcomeOfferBanner() {
  const isBannerDismissed = useShellStore((state) => state.isBannerDismissed);
  const dismissBanner = useShellStore((state) => state.dismissBanner);
  const setMembershipModalOpen = useShellStore((state) => state.setMembershipModalOpen);

  if (isBannerDismissed) {
    return null;
  }

  return (
    <div
      role="region"
      aria-label="Welcome membership offer"
      className="relative flex min-h-[40px] w-full items-center justify-center bg-[#FFC017] px-10 py-1.5 text-center text-xs font-medium text-[#121212] sm:text-sm"
    >
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        <Sparkles className="h-3.5 w-3.5 shrink-0 fill-[#121212]" aria-hidden="true" />
        <span>
          <strong>Welcome Offer:</strong> Access to everything. Now 30% off.
        </span>
        <button
          type="button"
          onClick={() => setMembershipModalOpen(true)}
          className="underline decoration-[#121212] underline-offset-2 font-semibold hover:opacity-80"
        >
          Upgrade now
        </button>
      </div>
      <button
        type="button"
        onClick={dismissBanner}
        aria-label="Dismiss welcome offer"
        className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-[#121212]/80 transition-colors hover:bg-black/10 hover:text-[#121212]"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}

