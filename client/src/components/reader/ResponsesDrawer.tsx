'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { HandHeart, X } from 'lucide-react';
import { Avatar, Button } from '@/components/ui';
import { formatRelativeDate } from '@/lib/formatters';

export interface ResponseItem {
  id: string;
  body: string;
  createdAt: string;
  totalClaps: number;
  user: {
    id: string;
    name: string;
    username: string;
    avatarUrl: string | null;
  };
  replies: Array<{
    id: string;
    body: string;
    createdAt: string;
    user: { id: string; name: string; username: string; avatarUrl: string | null };
  }>;
}

interface ResponsesDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  responses: ResponseItem[];
  onSubmitResponse: (body: string) => void;
}

export function ResponsesDrawer({
  isOpen,
  onClose,
  responses,
  onSubmitResponse,
}: ResponsesDrawerProps) {
  const [sort, setSort] = useState<'relevant' | 'recent'>('relevant');
  const [body, setBody] = useState('');

  const sorted = [...responses].sort((a, b) =>
    sort === 'relevant'
      ? b.totalClaps - a.totalClaps
      : new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  );

  const handleSubmit = () => {
    const trimmed = body.trim();
    if (!trimmed) return;
    onSubmitResponse(trimmed);
    setBody('');
  };

  return (
    <AnimatePresence>
      {isOpen ? (
        <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-label="Responses">
          <div onClick={onClose} className="fixed inset-0 bg-black/50" />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 360, damping: 34 }}
            className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-4">
              <h2 className="font-serif text-xl font-bold">Responses ({responses.length})</h2>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close responses"
                className="rounded-full p-1 text-[var(--text-secondary)] hover:bg-[var(--bg-hover)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-primary)] p-3">
              <textarea
                rows={3}
                value={body}
                onChange={(e) => setBody(e.target.value)}
                placeholder="What are your thoughts?"
                className="w-full resize-none bg-transparent text-sm focus:outline-none"
              />
              <div className="mt-2 flex justify-end">
                <Button size="sm" variant="primary" onClick={handleSubmit}>
                  Respond
                </Button>
              </div>
            </div>

            <div className="mt-4 flex items-center gap-3 text-xs">
              <button
                type="button"
                onClick={() => setSort('relevant')}
                className={sort === 'relevant' ? 'font-semibold text-[var(--text-primary)]' : 'text-[var(--text-secondary)]'}
              >
                Most relevant
              </button>
              <button
                type="button"
                onClick={() => setSort('recent')}
                className={sort === 'recent' ? 'font-semibold text-[var(--text-primary)]' : 'text-[var(--text-secondary)]'}
              >
                Most recent
              </button>
            </div>

            <div className="mt-4 flex-1 space-y-4 overflow-y-auto">
              {sorted.map((item) => (
                <div
                  key={item.id}
                  className="border-b border-[var(--border-hairline)] pb-4 text-sm"
                >
                  <div className="flex items-center gap-2">
                    <Avatar src={item.user.avatarUrl} name={item.user.name} size="sm" />
                    <div>
                      <p className="text-xs font-semibold">{item.user.name}</p>
                      <p className="text-[11px] text-[var(--text-muted)]">
                        {formatRelativeDate(item.createdAt)}
                      </p>
                    </div>
                  </div>
                  <p className="mt-2 text-sm text-[var(--text-primary)]">{item.body}</p>
                  <div className="mt-2 flex items-center gap-1.5 text-xs text-[var(--text-secondary)]">
                    <HandHeart className="h-3.5 w-3.5" />
                    <span>{item.totalClaps}</span>
                  </div>
                  {item.replies.map((reply) => (
                    <div
                      key={reply.id}
                      className="ml-5 mt-3 border-l-2 border-[var(--border-hairline)] pl-3 text-xs"
                    >
                      <p className="font-semibold">{reply.user.name}</p>
                      <p className="mt-1 text-[var(--text-secondary)]">{reply.body}</p>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </motion.aside>
        </div>
      ) : null}
    </AnimatePresence>
  );
}

