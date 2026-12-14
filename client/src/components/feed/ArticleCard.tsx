'use client';

import Link from 'next/link';
import {
  BadgeCheck,
  MessageCircle,
  MoreHorizontal,
  Repeat2,
  Sparkles,
  ThumbsDown,
} from 'lucide-react';
import { Avatar, DropdownMenu } from '@/components/ui';
import { formatRelativeDate } from '@/lib/formatters';
import { useFeedStore } from '@/stores/useFeedStore';
import { useToastStore } from '@/stores/useToastStore';
import type { FeedArticle } from '@/types/feed';
import { BookmarkPopover } from './BookmarkPopover';
import { MultiClapButton } from './MultiClapButton';

interface ArticleCardProps {
  article: FeedArticle;
}

export function ArticleCard({ article }: ArticleCardProps) {
  const pushToast = useToastStore((state) => state.pushToast);
  const muteArticleOrAuthor = useFeedStore((state) => state.muteArticleOrAuthor);

  const handleCopyLink = async () => {
    const url = `${window.location.origin}/p/${article.slug}`;
    await navigator.clipboard?.writeText(url);
    pushToast('Story link copied to clipboard', 'success');
  };

  const handleShowLess = () => {
    muteArticleOrAuthor(article.id);
    pushToast("We'll show fewer stories like this", 'default');
  };

  return (
    <article className="border-b border-[var(--border-hairline)] py-6">
      {/* Top Metadata Row */}
      <div className="flex items-center gap-2 text-xs text-[var(--text-secondary)]">
        {article.publication ? (
          <>
            <Link
              href={`/pub/${article.publication.slug}`}
              className="inline-flex items-center gap-1.5 hover:text-[var(--text-primary)]"
            >
              <Avatar
                src={article.publication.avatarUrl}
                name={article.publication.name}
                size="xs"
                shape="rounded"
              />
              <span>In {article.publication.name}</span>
            </Link>
            <span>by</span>
          </>
        ) : (
          <Avatar src={article.author.avatarUrl} name={article.author.name} size="xs" />
        )}

        <Link
          href={`/@${article.author.username}`}
          className="inline-flex items-center gap-1 font-medium text-[var(--text-primary)] hover:underline"
        >
          <span>{article.author.name}</span>
          {article.author.isVerified ? (
            <BadgeCheck className="h-3.5 w-3.5 text-sky-400" aria-label="Verified author" />
          ) : null}
        </Link>

        <span>·</span>
        <time>{formatRelativeDate(article.publishedAt)}</time>
      </div>

      {/* Main Content + 16:10 Right Thumbnail */}
      <div className="mt-2.5 flex items-start justify-between gap-6">
        <div className="min-w-0 flex-1">
          <Link href={`/p/${article.slug}`} className="group block">
            <h2 className="line-clamp-3 font-serif text-xl font-bold leading-snug tracking-tight text-[var(--text-primary)] group-hover:opacity-90 sm:text-[22px]">
              {article.title}
            </h2>
            {article.subtitle || article.excerpt ? (
              <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                {article.subtitle ?? article.excerpt}
              </p>
            ) : null}
          </Link>
        </div>

        {article.coverImageUrl ? (
          <Link href={`/p/${article.slug}`} className="shrink-0">
            <img
              src={article.coverImageUrl}
              alt={article.title}
              className="h-[70px] w-[112px] rounded object-cover sm:h-[100px] sm:w-[160px]"
            />
          </Link>
        ) : null}
      </div>

      {/* Bottom Action Bar */}
      <div className="mt-4 flex items-center justify-between">
        <div className="flex items-center gap-4 text-xs text-[var(--text-secondary)]">
          {article.isMemberOnly ? (
            <Sparkles
              aria-label="Member-only story"
              className="h-3.5 w-3.5 fill-[#FFC017] text-[#FFC017]"
            />
          ) : null}

          <MultiClapButton
            articleId={article.id}
            initialTotalClaps={article.totalClaps}
          />

          <Link
            href={`/p/${article.slug}#responses`}
            aria-label={`${article.commentCount} responses`}
            className="inline-flex items-center gap-1 hover:text-[var(--text-primary)]"
          >
            <MessageCircle className="h-4 w-4" />
            <span>{article.commentCount}</span>
          </Link>

          <span className="hidden items-center gap-1 sm:inline-flex" aria-label="Boosts">
            <Repeat2 className="h-4 w-4" />
            <span>{article.repostCount ?? 0}</span>
          </span>

          <span className="hidden sm:inline">{article.readingTimeMins} min read</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleShowLess}
            aria-label="Show less like this"
            className="rounded-full p-1 text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
          >
            <ThumbsDown className="h-4 w-4" />
          </button>

          <BookmarkPopover articleId={article.id} />

          <DropdownMenu
            trigger={
              <button
                type="button"
                aria-label="More story actions"
                className="rounded-full p-1 text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
              >
                <MoreHorizontal className="h-4 w-4" />
              </button>
            }
            items={[
              {
                id: 'copy',
                label: 'Copy link',
                onSelect: () => {
                  void handleCopyLink();
                },
              },
              {
                id: 'mute-author',
                label: `Mute ${article.author.name}`,
                onSelect: handleShowLess,
              },
              ...(article.publication
                ? [
                    {
                      id: 'mute-pub',
                      label: `Mute ${article.publication.name}`,
                      onSelect: handleShowLess,
                    },
                  ]
                : []),
            ]}
          />
        </div>
      </div>
    </article>
  );
}

