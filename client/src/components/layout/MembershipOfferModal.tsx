'use client';

import { Check, Sparkles } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { Button, Modal } from '@/components/ui';
import { useShellStore } from '@/stores/useShellStore';

export function MembershipOfferModal() {
  const router = useRouter();
  const isOpen = useShellStore((state) => state.isMembershipModalOpen);
  const setOpen = useShellStore((state) => state.setMembershipModalOpen);

  const handleSelectPlan = () => {
    setOpen(false);
    router.push('/membership');
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={() => setOpen(false)}
      title="Support independent writing"
      description="Unlock every member-only story, audio narration, and ad-free reading with 30% off."
      maxWidthClass="max-w-2xl"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col justify-between rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-primary)] p-5">
          <div>
            <div className="flex items-center gap-2 text-sm font-semibold">
              <Sparkles className="h-4 w-4 text-[#FFC017]" />
              <span>Medium Member</span>
            </div>
            <p className="mt-2 font-serif text-3xl font-bold">
              \$3.50 <span className="text-sm font-normal text-[var(--text-secondary)]">/ mo</span>
            </p>
            <ul className="mt-4 space-y-2 text-xs text-[var(--text-secondary)]">
              <li className="flex items-center gap-2">
                <Check className="h-3.5 w-3.5 text-[#1A8917]" /> Unlimited member-only stories
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-3.5 w-3.5 text-[#1A8917]" /> Listen to audio narrations
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-3.5 w-3.5 text-[#1A8917]" /> Support the writers you read
              </li>
            </ul>
          </div>
          <Button variant="primary" className="mt-6 w-full" onClick={handleSelectPlan}>
            Choose Member
          </Button>
        </div>

        <div className="flex flex-col justify-between rounded-xl border border-[#FFC017]/50 bg-[var(--bg-primary)] p-5">
          <div>
            <div className="flex items-center gap-2 text-sm font-semibold text-[#FFC017]">
              <Sparkles className="h-4 w-4 fill-[#FFC017]" />
              <span>Friend of Medium</span>
            </div>
            <p className="mt-2 font-serif text-3xl font-bold">
              \$10.50 <span className="text-sm font-normal text-[var(--text-secondary)]">/ mo</span>
            </p>
            <ul className="mt-4 space-y-2 text-xs text-[var(--text-secondary)]">
              <li className="flex items-center gap-2">
                <Check className="h-3.5 w-3.5 text-[#FFC017]" /> All Medium Member benefits
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-3.5 w-3.5 text-[#FFC017]" /> 4x more support for writers
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-3.5 w-3.5 text-[#FFC017]" /> Share any story with non-members
              </li>
            </ul>
          </div>
          <Button variant="gold" className="mt-6 w-full" onClick={handleSelectPlan}>
            Become a Friend
          </Button>
        </div>
      </div>
    </Modal>
  );
}

