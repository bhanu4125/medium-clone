'use client';

import Link from 'next/link';
import { Avatar, Modal } from '@/components/ui';

export interface FollowPerson {
  id: string;
  name: string;
  username: string;
  bio: string | null;
}

interface FollowListModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  people: FollowPerson[];
}

export function FollowListModal({ isOpen, onClose, title, people }: FollowListModalProps) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title}>
      <div className="max-h-80 space-y-3 overflow-y-auto">
        {people.length === 0 ? (
          <p className="text-sm text-[var(--text-secondary)]">No users to display yet.</p>
        ) : (
          people.map((person) => (
            <Link
              key={person.id}
              href={`/@${person.username}`}
              onClick={onClose}
              className="flex items-center gap-3 rounded-lg p-2 hover:bg-[var(--bg-hover)]"
            >
              <Avatar src={null} name={person.name} size="md" />
              <div className="min-w-0">
                <p className="truncate text-sm font-medium">{person.name}</p>
                {person.bio ? (
                  <p className="truncate text-xs text-[var(--text-secondary)]">{person.bio}</p>
                ) : null}
              </div>
            </Link>
          ))
        )}
      </div>
    </Modal>
  );
}
