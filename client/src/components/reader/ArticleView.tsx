'use client';

import { useState } from 'react';
import { BadgeCheck, Highlighter, MessageCircle, Volume2 } from 'lucide-react';
import { MultiClapButton } from '@/components/feed/MultiClapButton';
import { Avatar, Button } from '@/components/ui';
import { AudioPlayer } from './AudioPlayer';
import { MarginNotesDrawer, type MarginHighlightItem } from './MarginNotesDrawer';
import { ReadingProgressBar } from './ReadingProgressBar';
import { ResponsesDrawer, type ResponseItem } from './ResponsesDrawer';
import { TextHighlighter } from './TextHighlighter';

interface ArticleViewProps {
  slug: string;
}

const DEMO_PARAGRAPHS = [
  'Great editorial typography disappears behind the ideas it carries. When designing a dark reading surface, pure black creates harsh halation against crisp off-white text.',
  'By anchoring the canvas at #121212 and elevating cards to #191919, the eye relaxes into a warm, paper-like rhythm that sustains long-form reading.',
];

export function ArticleView({ slug }: ArticleViewProps) {
  const [isAudioOpen, setIsAudioOpen] = useState(false);
  const [isResponsesOpen, setIsResponsesOpen] = useState(false);
  const [isNotesOpen, setIsNotesOpen] = useState(false);
  const [selectedQuote, setSelectedQuote] = useState('');
  const [highlights, setHighlights] = useState<MarginHighlightItem[]>([]);
  const [responses, setResponses] = useState<ResponseItem[]>([]);

  const title = slug.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());

  const handleMouseUp = () => {
    const selection = window.getSelection()?.toString().trim() ?? '';
    setSelectedQuote(selection);
  };

  return (
    <article className="mx-auto max-w-[680px] px-4 py-10 sm:px-6" onMouseUp={handleMouseUp}>
      <ReadingProgressBar />

      <h1 className="font-serif text-3xl font-bold leading-tight tracking-tight sm:text-[42px]">
        {title || 'Designing Dark Editorial Interfaces That Breathe'}
      </h1>
      <p className="mt-3 text-lg text-[var(--text-secondary)]">
        Why #121212 surfaces, restrained contrast, and serif rhythm make long-form reading effortless.
      </p>

      {/* Author Row */}
      <div className="mt-6 flex items-center justify-between border-y border-[var(--border-hairline)] py-4">
        <div className="flex items-center gap-3">
          <Avatar src={null} name="Marcus Vance" size="md" />
          <div>
            <div className="flex items-center gap-1.5 text-sm font-medium">
              <span>Marcus Vance</span>
              <BadgeCheck className="h-4 w-4 text-sky-400" />
            </div>
            <p className="text-xs text-[var(--text-secondary)]">6 min read · Published in The Craft of Software</p>
          </div>
        </div>
        <Button size="sm" variant="outline">
          Follow
        </Button>
      </div>

      {/* Action Bar */}
      <div className="flex items-center justify-between border-b border-[var(--border-hairline)] py-3 text-xs text-[var(--text-secondary)]">
        <div className="flex items-center gap-5">
          <MultiClapButton articleId={slug} initialTotalClaps={11500} />
          <button
            type="button"
            onClick={() => setIsResponsesOpen(true)}
            className="inline-flex items-center gap-1.5 hover:text-[var(--text-primary)]"
          >
            <MessageCircle className="h-4 w-4" />
            <span>{responses.length}</span>
          </button>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setIsNotesOpen(true)}
            aria-label="Open margin notes"
            className="inline-flex items-center gap-1 hover:text-[var(--text-primary)]"
          >
            <Highlighter className="h-4 w-4" />
            <span>Notes ({highlights.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setIsAudioOpen(true)}
            aria-label="Listen to story"
            className="inline-flex items-center gap-1 hover:text-[var(--text-primary)]"
          >
            <Volume2 className="h-4 w-4" />
            <span>Listen</span>
          </button>
        </div>
      </div>

      {selectedQuote ? (
        <div className="my-4">
          <TextHighlighter
            selectedText={selectedQuote}
            authorName="Marcus Vance"
            storyTitle={title}
            onHighlight={(quote, note) => {
              setHighlights((prev) => [
                { id: `hl-${Date.now()}`, quote, note: note ?? null, color: 'YELLOW' },
                ...prev,
              ]);
              setSelectedQuote('');
            }}
            onOpenMarginNotes={() => setIsNotesOpen(true)}
          />
        </div>
      ) : null}

      <div className="mt-8 space-y-6 font-serif text-[20px] leading-[1.65] text-[var(--text-primary)]">
        {DEMO_PARAGRAPHS.map((paragraph, idx) => (
          <p key={idx}>{paragraph}</p>
        ))}
      </div>

      <AudioPlayer
        title={title}
        paragraphs={DEMO_PARAGRAPHS}
        isOpen={isAudioOpen}
        onClose={() => setIsAudioOpen(false)}
      />

      <MarginNotesDrawer
        isOpen={isNotesOpen}
        onClose={() => setIsNotesOpen(false)}
        highlights={highlights}
        onDeleteHighlight={(id) =>
          setHighlights((prev) => prev.filter((item) => item.id !== id))
        }
      />

      <ResponsesDrawer
        isOpen={isResponsesOpen}
        onClose={() => setIsResponsesOpen(false)}
        responses={responses}
        onSubmitResponse={(body) =>
          setResponses((prev) => [
            {
              id: `resp-${Date.now()}`,
              body,
              createdAt: new Date().toISOString(),
              totalClaps: 0,
              user: { id: 'u1', name: 'Reader', username: 'reader', avatarUrl: null },
              replies: [],
            },
            ...prev,
          ])
        }
      />
    </article>
  );
}

