export type FeedTab = 'for-you' | 'featured';

export interface FeedAuthor {
  id: string;
  name: string;
  username: string;
  avatarUrl: string | null;
  isVerified: boolean;
}

export interface FeedPublication {
  id: string;
  name: string;
  slug: string;
  avatarUrl: string | null;
}

export interface FeedTag {
  id: string;
  name: string;
  slug: string;
}

export interface FeedArticle {
  id: string;
  title: string;
  subtitle: string | null;
  slug: string;
  excerpt: string | null;
  coverImageUrl: string | null;
  readingTimeMins: number;
  isMemberOnly: boolean;
  isFeatured: boolean;
  publishedAt: string | null;
  author: FeedAuthor;
  publication: FeedPublication | null;
  tags: FeedTag[];
  totalClaps: number;
  commentCount: number;
  repostCount?: number;
}

export interface FeedResponse {
  items: FeedArticle[];
  nextCursor: string | null;
  hasMore: boolean;
}

export interface StaffPickItem {
  id: string;
  title: string;
  slug: string;
  publishedAt: string | null;
  author: FeedAuthor;
  publication: FeedPublication | null;
}

