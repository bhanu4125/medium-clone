'use client';

import { useState } from 'react';
import { Flame, Share2 } from 'lucide-react';
import { Button, Modal, Tabs } from '@/components/ui';
import { apiRequest } from '@/lib/api';
import { useAuthStore } from '@/stores/useAuthStore';
import { useShellStore } from '@/stores/useShellStore';
import { useToastStore } from '@/stores/useToastStore';
import { CSLiteratureTrivia } from './CSLiteratureTrivia';
import { TechConnectionsGame } from './TechConnectionsGame';

type GameTab = 'connections' | 'trivia';

const GAME_TABS = [
  { id: 'connections', label: 'Daily Tech Word Grid' },
  { id: 'trivia', label: 'CS & Literature Trivia' },
] as const;

export function PlayGamesModal() {
  const isOpen = useShellStore((state) => state.isGamesModalOpen);
  const setOpen = useShellStore((state) => state.setGamesModalOpen);
  const user = useAuthStore((state) => state.user);
  const pushToast = useToastStore((state) => state.pushToast);

  const [activeTab, setActiveTab] = useState<GameTab>('connections');
  const [streak, setStreak] = useState(1);
  const [lastResult, setLastResult] = useState<{ score: number; won: boolean } | null>(
    null,
  );

  const handleComplete = async (score: number, won: boolean) => {
    setLastResult({ score, won });
    setStreak((prev) => (won ? prev + 1 : 0));

    if (!user) return;
    try {
      const res = await apiRequest<{ streak: number }>('/games/score', {
        method: 'POST',
        body: JSON.stringify({
          gameType: activeTab === 'connections' ? 'CONNECTIONS' : 'TRIVIA',
          score,
          won,
        }),
      });
      setStreak(res.streak);
    } catch {
      // Keep local streak in demo mode
    }
  };

  const handleShareScore = async () => {
    if (!lastResult) return;
    const text = `Medium Daily Games — Score: ${lastResult.score} | Streak: ${streak} 🔥`;
    await navigator.clipboard?.writeText(text);
    pushToast('Score card copied to clipboard!', 'success');
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={() => setOpen(false)}
      title="Medium Daily Games"
      description="Take a quick editorial brain break."
      maxWidthClass="max-w-xl"
    >
      <div className="mb-4 flex items-center justify-between">
        <Tabs
          tabs={GAME_TABS}
          activeTab={activeTab}
          onChange={(tab) => {
            setActiveTab(tab);
            setLastResult(null);
          }}
          layoutId="games-tab-underline"
        />
        <span className="inline-flex items-center gap-1 rounded-full bg-[#FFC017]/15 px-3 py-1 text-xs font-semibold text-[#FFC017]">
          <Flame className="h-3.5 w-3.5 fill-[#FFC017]" />
          <span>{streak}d streak</span>
        </span>
      </div>

      {lastResult ? (
        <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-primary)] p-6 text-center">
          <p className="text-xs uppercase tracking-wider text-[var(--text-secondary)]">
            {lastResult.won ? 'Victory' : 'Round Complete'}
          </p>
          <p className="mt-2 font-serif text-4xl font-bold text-[#FFC017]">
            {lastResult.score} pts
          </p>
          <p className="mt-1 text-xs text-[var(--text-secondary)]">
            Current streak: {streak}
          </p>
          <div className="mt-5 flex justify-center gap-3">
            <Button variant="gold" size="sm" onClick={() => void handleShareScore()}>
              <Share2 className="h-3.5 w-3.5" />
              <span>Share score card</span>
            </Button>
            <Button variant="secondary" size="sm" onClick={() => setLastResult(null)}>
              Play again
            </Button>
          </div>
        </div>
      ) : activeTab === 'connections' ? (
        <TechConnectionsGame onComplete={(s, w) => void handleComplete(s, w)} />
      ) : (
        <CSLiteratureTrivia onComplete={(s, w) => void handleComplete(s, w)} />
      )}
    </Modal>
  );
}

