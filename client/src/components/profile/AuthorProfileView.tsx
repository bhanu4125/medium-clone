'use client';

import { useState } from 'react';
import Link from 'next/link';
import { BadgeCheck, Pin } from 'lucide-react';
import { Avatar, Badge, Button, Tabs } from '@/components/ui';
import { BioEditorModal } from './BioEditorModal';
import { FollowListModal } from './FollowListModal';

type ProfileTab = 'home' | 'lists' | 'about';

const PROFILE_TABS = [
  { id: 'home', label: 'Home' },
  { id: 'lists', label: 'Lists' },
  { id: 'about', label: 'About' },
] as const;

interface AuthorProfileViewProps {
  username: string;
}

export function AuthorProfileView({ username }: AuthorProfileViewProps) {
  const cleanHandle = username.replace(/^@/, '');
  const displayName = cleanHandle.replace(/_/g, ' ');
  const [activeTab, setActiveTab] = useState<ProfileTab>('home');
  const [isFollowing, setIsFollowing] = useState(false);
  const [isFollowersOpen, setIsFollowersOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [profileName, setProfileName] = useState(displayName);
  const [profileBio, setProfileBio] = useState(
    'Writing about distributed systems, TypeScript, and editorial design craft.',
  );

  return (
    <div className="mx-auto grid max-w-5xl gap-10 px-4 py-8 sm:px-6 lg:grid-cols-[1fr_280px]">
      <div>
        <h1 className="font-serif text-4xl font-bold capitalize">{displayName}</h1>
        <div className="mt-6">
          <Tabs
            tabs={PROFILE_TABS}
            activeTab={activeTab}
            onChange={setActiveTab}
            layoutId="profile-tab-underline"
          />
        </div>

        <div className="mt-6">
          {activeTab === 'home' ? (
            <article className="border-b border-[var(--border-hairline)] pb-6">
              <div className="mb-2 flex items-center gap-1.5 text-xs text-[#FFC017]">
                <Pin className="h-3.5 w-3.5" />
                <span>Pinned story</span>
              </div>
              <Link
                href="/p/zero-bloat-typescript-monorepos-at-scale"
                className="font-serif text-xl font-bold hover:underline"
              >
                Zero-Bloat TypeScript Monorepos at Scale
              </Link>
              <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
                Lessons from structuring 25,000+ lines of strict TypeScript with co-located tests.
              </p>
            </article>
          ) : null}

          {activeTab === 'lists' ? (
            <p className="text-sm text-[var(--text-secondary)]">
              Public reading lists curated by @{cleanHandle}.
            </p>
          ) : null}

          {activeTab === 'about' ? (
            <p className="font-serif text-base leading-relaxed text-[var(--text-secondary)]">
              Staff systems engineer &amp; editorial essayist writing about distributed architecture, typography, and humane software.
            </p>
          ) : null}
        </div>
      </div>

      <aside className="h-fit space-y-4 border-l-0 border-[var(--border-hairline)] lg:border-l lg:pl-8">
        <Avatar src={null} name={displayName} size="xl" />
        <div>
          <div className="flex items-center gap-1.5">
            <h2 className="text-base font-bold capitalize">{profileName}</h2>
            <BadgeCheck className="h-4 w-4 text-sky-400" />
          </div>
          <button
            type="button"
            onClick={() => setIsFollowersOpen(true)}
            className="text-xs text-[var(--text-secondary)] hover:underline"
          >
            520 Followers
          </button>
        </div>
        <Badge variant="gold">Friend of Medium</Badge>
        <p className="text-xs leading-relaxed text-[var(--text-secondary)]">{profileBio}</p>
        <div className="flex items-center gap-2">
          <Button
            variant={isFollowing ? 'secondary' : 'primary'}
            size="sm"
            onClick={() => setIsFollowing((f) => !f)}
          >
            {isFollowing ? 'Following' : 'Follow'}
          </Button>
          <Button variant="ghost" size="sm" onClick={() => setIsEditOpen(true)}>
            Edit profile
          </Button>
        </div>
      </aside>

      <FollowListModal
        isOpen={isFollowersOpen}
        onClose={() => setIsFollowersOpen(false)}
        title="Followers"
        people={[
          { id: 'u1', name: 'Marcus Vance', username: 'marcusvance', bio: 'Design systems architect' },
        ]}
      />

      <BioEditorModal
        isOpen={isEditOpen}
        onClose={() => setIsEditOpen(false)}
        initialName={profileName}
        initialBio={profileBio}
        onSaved={(nextName, nextBio) => {
          setProfileName(nextName);
          setProfileBio(nextBio);
        }}
      />
    </div>
  );
}

