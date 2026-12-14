export type MembershipTier = 'FREE' | 'MEMBER' | 'FRIEND_OF_MEDIUM';

export interface UserProfile {
  id: string;
  email: string;
  username: string;
  name: string;
  bio: string | null;
  avatarUrl: string | null;
  isVerified: boolean;
  membershipTier: MembershipTier;
  createdAt?: string;
  _count?: {
    followers: number;
    following: number;
    articles: number;
  };
}

export interface FollowingSummary {
  id: string;
  name: string;
  username: string;
  avatarUrl: string | null;
  type: 'author' | 'publication';
}

export interface SearchPreviewResults {
  query: string;
  articles: Array<{
    id: string;
    title: string;
    slug: string;
    highlightedTitle: string;
    author: { name: string; username: string };
  }>;
  authors: Array<{
    id: string;
    name: string;
    username: string;
    avatarUrl: string | null;
  }>;
  tags: Array<{
    id: string;
    name: string;
    slug: string;
  }>;
}

