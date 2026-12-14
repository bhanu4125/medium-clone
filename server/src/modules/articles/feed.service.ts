import { ArticleStatus } from '@prisma/client';
import { prisma } from '../../lib/prisma.js';
import { calculateReadTimeMins } from '../../utils/readTime.js';
import type { FeedQueryInput } from './articles.schema.js';

export interface FeedArticleItem {
  id: string;
  title: string;
  subtitle: string | null;
  slug: string;
  excerpt: string | null;
  coverImageUrl: string | null;
  readingTimeMins: number;
  isMemberOnly: boolean;
  isFeatured: boolean;
  publishedAt: Date | null;
  author: {
    id: string;
    name: string;
    username: string;
    avatarUrl: string | null;
    isVerified: boolean;
  };
  publication: {
    id: string;
    name: string;
    slug: string;
    avatarUrl: string | null;
  } | null;
  tags: Array<{ id: string; name: string; slug: string }>;
  totalClaps: number;
  commentCount: number;
  score: number;
}

export interface FeedResult {
  items: FeedArticleItem[];
  nextCursor: string | null;
  hasMore: boolean;
}

interface ScoreContext {
  followedAuthorIds: Set<string>;
  preferredTopic?: string;
  nowMs: number;
}

export function computeFeedScore(
  article: {
    authorId: string;
    publishedAt: Date | null;
    totalClaps: number;
    commentCount: number;
    tags: Array<{ slug: string }>;
  },
  ctx: ScoreContext,
): number {
  const ageHours = article.publishedAt
    ? Math.max(0, (ctx.nowMs - article.publishedAt.getTime()) / (1000 * 60 * 60))
    : 720;

  const recencyScore = Math.max(0, 100 - ageHours * 0.75);
  const engagementScore = Math.min(80, article.totalClaps * 0.05 + article.commentCount * 2.5);
  const followBoost = ctx.followedAuthorIds.has(article.authorId) ? 45 : 0;
  const topicBoost =
    ctx.preferredTopic && article.tags.some((t) => t.slug === ctx.preferredTopic) ? 30 : 0;

  return Number((recencyScore + engagementScore + followBoost + topicBoost).toFixed(2));
}

export async function getFeedArticles(
  query: FeedQueryInput,
  viewerId?: string,
): Promise<FeedResult> {
  const { tab, topic, cursor, limit } = query;

  const followedRows = viewerId
    ? await prisma.follow.findMany({
        where: { followerId: viewerId },
        select: { followingId: true },
      })
    : [];

  const followedAuthorIds = new Set(followedRows.map((row) => row.followingId));

  const topicFilter =
    topic && topic !== 'for-you' && topic !== 'following'
      ? { tags: { some: { slug: topic } } }
      : {};

  const followingFilter =
    topic === 'following' && viewerId
      ? { authorId: { in: Array.from(followedAuthorIds) } }
      : {};

  const featuredFilter = tab === 'featured' ? { isFeatured: true } : {};

  const rawArticles = await prisma.article.findMany({
    where: {
      status: ArticleStatus.PUBLISHED,
      ...featuredFilter,
      ...topicFilter,
      ...followingFilter,
    },
    ...(cursor ? { cursor: { id: cursor }, skip: 1 } : {}),
    take: limit + 1,
    orderBy: [{ publishedAt: 'desc' }, { id: 'desc' }],
    select: {
      id: true,
      title: true,
      subtitle: true,
      slug: true,
      content: true,
      excerpt: true,
      coverImageUrl: true,
      readingTimeMins: true,
      isMemberOnly: true,
      isFeatured: true,
      publishedAt: true,
      authorId: true,
      author: {
        select: {
          id: true,
          name: true,
          username: true,
          avatarUrl: true,
          isVerified: true,
        },
      },
      publication: {
        select: {
          id: true,
          name: true,
          slug: true,
          avatarUrl: true,
        },
      },
      tags: {
        select: {
          id: true,
          name: true,
          slug: true,
        },
      },
      claps: {
        select: { count: true },
      },
      _count: {
        select: { comments: true },
      },
    },
  });

  const hasMore = rawArticles.length > limit;
  const pageSlice = hasMore ? rawArticles.slice(0, limit) : rawArticles;
  const nowMs = Date.now();

  const items: FeedArticleItem[] = pageSlice.map((article) => {
    const totalClaps = article.claps.reduce((sum, item) => sum + item.count, 0);
    const commentCount = article._count.comments;
    const readingTimeMins =
      article.readingTimeMins > 0
        ? article.readingTimeMins
        : calculateReadTimeMins(article.content);

    const score =
      tab === 'for-you'
        ? computeFeedScore(
            {
              authorId: article.authorId,
              publishedAt: article.publishedAt,
              totalClaps,
              commentCount,
              tags: article.tags,
            },
            { followedAuthorIds, preferredTopic: topic, nowMs },
          )
        : 100;

    return {
      id: article.id,
      title: article.title,
      subtitle: article.subtitle,
      slug: article.slug,
      excerpt: article.excerpt,
      coverImageUrl: article.coverImageUrl,
      readingTimeMins,
      isMemberOnly: article.isMemberOnly,
      isFeatured: article.isFeatured,
      publishedAt: article.publishedAt,
      author: article.author,
      publication: article.publication,
      tags: article.tags,
      totalClaps,
      commentCount,
      score,
    };
  });

  if (tab === 'for-you') {
    items.sort((a, b) => b.score - a.score);
  }

  const nextCursor = hasMore ? (pageSlice[pageSlice.length - 1]?.id ?? null) : null;

  return {
    items,
    nextCursor,
    hasMore,
  };
}

export async function getStaffPicks(limit: number) {
  return prisma.article.findMany({
    where: {
      status: ArticleStatus.PUBLISHED,
      isStaffPick: true,
    },
    take: limit,
    orderBy: [{ publishedAt: 'desc' }],
    select: {
      id: true,
      title: true,
      slug: true,
      publishedAt: true,
      author: {
        select: {
          id: true,
          name: true,
          username: true,
          avatarUrl: true,
          isVerified: true,
        },
      },
      publication: {
        select: {
          id: true,
          name: true,
          slug: true,
          avatarUrl: true,
        },
      },
    },
  });
}

