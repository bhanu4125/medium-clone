import { create } from 'zustand';
import { apiRequest } from '@/lib/api';
import type { FeedArticle, FeedResponse, FeedTab } from '@/types/feed';

const FALLBACK_ARTICLES: FeedArticle[] = [
  {
    id: 'demo-art-1',
    title: 'Designing Dark Editorial Interfaces That Breathe',
    subtitle:
      'Why #121212 surfaces, restrained contrast, and serif rhythm make long-form reading effortless.',
    slug: 'designing-dark-editorial-interfaces-that-breathe',
    excerpt:
      'Why #121212 surfaces, restrained contrast, and serif rhythm make long-form reading effortless.',
    coverImageUrl:
      'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=640&h=400&fit=crop',
    readingTimeMins: 6,
    isMemberOnly: true,
    isFeatured: true,
    publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 6).toISOString(),
    author: {
      id: 'auth-marcus',
      name: 'Marcus Vance',
      username: 'marcusvance',
      avatarUrl:
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop',
      isVerified: true,
    },
    publication: {
      id: 'pub-craft',
      name: 'The Craft of Software',
      slug: 'the-craft-of-software',
      avatarUrl:
        'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=80&h=80&fit=crop',
    },
    tags: [
      { id: 't1', name: 'Design Systems', slug: 'design-systems' },
      { id: 't2', name: 'Software Engineering', slug: 'software-engineering' },
    ],
    totalClaps: 11500,
    commentCount: 148,
    repostCount: 34,
  },
  {
    id: 'demo-art-2',
    title: 'Zero-Bloat TypeScript Monorepos at Scale',
    subtitle:
      'Lessons from structuring 25,000+ lines of strict TypeScript with co-located tests.',
    slug: 'zero-bloat-typescript-monorepos-at-scale',
    excerpt:
      'Lessons from structuring 25,000+ lines of strict TypeScript with co-located tests.',
    coverImageUrl:
      'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=640&h=400&fit=crop',
    readingTimeMins: 8,
    isMemberOnly: false,
    isFeatured: true,
    publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2).toISOString(),
    author: {
      id: 'auth-elena',
      name: 'Elena Rostova',
      username: 'elenarostova',
      avatarUrl:
        'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&h=80&fit=crop',
      isVerified: true,
    },
    publication: {
      id: 'pub-craft',
      name: 'The Craft of Software',
      slug: 'the-craft-of-software',
      avatarUrl:
        'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=80&h=80&fit=crop',
    },
    tags: [
      { id: 't3', name: 'Programming', slug: 'programming' },
      { id: 't4', name: 'Software Engineering', slug: 'software-engineering' },
    ],
    totalClaps: 4200,
    commentCount: 64,
    repostCount: 19,
  },
];

interface FeedState {
  tab: FeedTab;
  topic: string;
  items: FeedArticle[];
  nextCursor: string | null;
  hasMore: boolean;
  isLoading: boolean;
  isLoadingMore: boolean;
  mutedIds: string[];
  setTab: (tab: FeedTab) => void;
  setTopic: (topic: string) => void;
  fetchFeed: (reset?: boolean) => Promise<void>;
  incrementArticleClaps: (articleId: string, delta: number) => void;
  muteArticleOrAuthor: (articleId: string) => void;
}

export const useFeedStore = create<FeedState>((set, get) => ({
  tab: 'for-you',
  topic: 'for-you',
  items: [],
  nextCursor: null,
  hasMore: false,
  isLoading: false,
  isLoadingMore: false,
  mutedIds: [],

  setTab: (tab) => {
    set({ tab });
    void get().fetchFeed(true);
  },

  setTopic: (topic) => {
    set({ topic });
    void get().fetchFeed(true);
  },

  fetchFeed: async (reset = true) => {
    const { tab, topic, nextCursor, isLoading, isLoadingMore, mutedIds } = get();
    if (reset && isLoading) return;
    if (!reset && (isLoadingMore || !nextCursor)) return;

    set(reset ? { isLoading: true } : { isLoadingMore: true });

    try {
      const params = new URLSearchParams({
        tab,
        topic,
        limit: '10',
      });
      if (!reset && nextCursor) {
        params.set('cursor', nextCursor);
      }

      const data = await apiRequest<FeedResponse>(`/articles/feed?${params.toString()}`);
      const filtered = data.items.filter((item) => !mutedIds.includes(item.id));
      const itemsToUse = reset && filtered.length === 0 ? FALLBACK_ARTICLES : filtered;

      set((state) => ({
        items: reset ? itemsToUse : [...state.items, ...filtered],
        nextCursor: data.nextCursor,
        hasMore: data.hasMore,
        isLoading: false,
        isLoadingMore: false,
      }));
    } catch {
      set({
        items: reset ? FALLBACK_ARTICLES : get().items,
        nextCursor: null,
        hasMore: false,
        isLoading: false,
        isLoadingMore: false,
      });
    }
  },

  incrementArticleClaps: (articleId, delta) => {
    set((state) => ({
      items: state.items.map((item) =>
        item.id === articleId ? { ...item, totalClaps: item.totalClaps + delta } : item,
      ),
    }));
  },

  muteArticleOrAuthor: (articleId) => {
    set((state) => ({
      mutedIds: [...state.mutedIds, articleId],
      items: state.items.filter((item) => item.id !== articleId),
    }));
  },
}));

