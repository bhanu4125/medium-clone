'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Avatar, Button } from '@/components/ui';

interface AuthorFollowCardProps {
  name: string;
  username: string;
  bio: string;
  followerCount: number;
}

export function AuthorFollowCard({
  name,
  username,
  bio,
  followerCount,
}: AuthorFollowCardProps) {
  const [following, setFollowing] = useState(false);

  return (
    <section
      aria-label="About the author"
      className="my-10 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <Avatar src={null} name={name} size="lg" />
          <div>
            <Link href={`/@${username}`} className="font-serif text-xl font-bold hover:underline">
              Written by {name}
            </Link>
            <p className="text-xs text-[var(--text-secondary)]">
              {followerCount.toLocaleString()} Followers
            </p>
          </div>
        </div>
        <Button
          variant={following ? 'secondary' : 'primary'}
          size="sm"
          onClick={() => setFollowing((f) => !f)}
        >
          {following ? 'Following' : 'Follow'}
        </Button>
      </div>
      <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">{bio}</p>
    </section>
  );
}
