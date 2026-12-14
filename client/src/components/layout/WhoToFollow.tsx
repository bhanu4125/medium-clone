'use client';

import { useState } from 'react';
import Link from 'next/link';
import { BadgeCheck } from 'lucide-react';
import { Avatar, Button } from '@/components/ui';
import { apiRequest } from '@/lib/api';
import { useAuthStore } from '@/stores/useAuthStore';
import { useShellStore } from '@/stores/useShellStore';

interface SuggestedAuthor {
  id: string;
  name: string;
  username: string;
  bio: string;
  avatarUrl: string | null;
  isVerified: boolean;
}

const SUGGESTED_AUTHORS: SuggestedAuthor[] = [
  {
    id: 'auth-elena',
    name: 'Elena Rostova',
    username: 'elenarostova',
    bio: 'Staff systems engineer & editorial essayist.',
    avatarUrl:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&h=80&fit=crop',
    isVerified: true,
  },
  {
    id: 'auth-marcus',
    name: 'Marcus Vance',
    username: 'marcusvance',
    bio: 'Design systems architect & typographer.',
    avatarUrl:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop',
    isVerified: true,
  },
];

export function WhoToFollow() {
  const user = useAuthStore((state) => state.user);
  const openAuthModal = useShellStore((state) => state.openAuthModal);
  const [followingIds, setFollowingIds] = useState<string[]>([]);

  const handleToggleFollow = async (authorId: string) => {
    if (!user) {
      openAuthModal('signin');
      return;
    }

    const isFollowing = followingIds.includes(authorId);
    setFollowingIds((prev) =>
      isFollowing ? prev.filter((id) => id !== authorId) : [...prev, authorId],
    );

    try {
      await apiRequest(`/users/${authorId}/follow`, { method: 'POST' });
    } catch {
      // Optimistic state retained in demo mode
    }
  };

  return (
    <section aria-label="Who to follow">
      <h3 className="text-sm font-semibold text-[var(--text-primary)]">Who to follow</h3>
      <div className="mt-4 space-y-4">
        {SUGGESTED_AUTHORS.map((author) => {
          const isFollowing = followingIds.includes(author.id);
          return (
            <div key={author.id} className="flex items-start justify-between gap-3">
              <div className="flex min-w-0 items-start gap-2.5">
                <Avatar src={author.avatarUrl} name={author.name} size="md" />
                <div className="min-w-0">
                  <Link
                    href={`/@${author.username}`}
                    className="inline-flex items-center gap-1 text-sm font-semibold text-[var(--text-primary)] hover:underline"
                  >
                    <span className="truncate">{author.name}</span>
                    {author.isVerified ? (
                      <BadgeCheck className="h-3.5 w-3.5 shrink-0 text-sky-400" />
                    ) : null}
                  </Link>
                  <p className="line-clamp-2 text-xs text-[var(--text-secondary)]">
                    {author.bio}
                  </p>
                </div>
              </div>
              <Button
                size="sm"
                variant={isFollowing ? 'secondary' : 'outline'}
                onClick={() => void handleToggleFollow(author.id)}
              >
                {isFollowing ? 'Following' : 'Follow'}
              </Button>
            </div>
          );
        })}
      </div>
    </section>
  );
}

