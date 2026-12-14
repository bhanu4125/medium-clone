import { ForbiddenError, NotFoundError } from '../../lib/errors.js';
import { prisma } from '../../lib/prisma.js';

export type StatsRange = '7d' | '30d' | '90d';

const RANGE_DAYS: Record<StatsRange, number> = {
  '7d': 7,
  '30d': 30,
  '90d': 90,
};

export function calculateReadRatio(views: number, reads: number): number {
  if (views <= 0) return 0;
  return Number(((reads / views) * 100).toFixed(1));
}

function getWindowStartDate(range: StatsRange): Date {
  const days = RANGE_DAYS[range];
  const d = new Date();
  d.setUTCHours(0, 0, 0, 0);
  d.setUTCDate(d.getUTCDate() - (days - 1));
  return d;
}

export async function getCreatorStatsOverview(authorId: string, range: StatsRange) {
  const since = getWindowStartDate(range);

  const [articles, dailyStats, followerCount, newFollowers] = await Promise.all([
    prisma.article.findMany({
      where: { authorId },
      select: {
        id: true,
        title: true,
        slug: true,
        publishedAt: true,
        readingTimeMins: true,
        dailyStats: {
          where: { date: { gte: since } },
          select: { views: true, reads: true, claps: true },
        },
      },
    }),
    prisma.articleDailyStat.findMany({
      where: {
        article: { authorId },
        date: { gte: since },
      },
      orderBy: { date: 'asc' },
      select: {
        date: true,
        views: true,
        reads: true,
        claps: true,
      },
    }),
    prisma.follow.count({ where: { followingId: authorId } }),
    prisma.follow.count({
      where: { followingId: authorId, createdAt: { gte: since } },
    }),
  ]);

  const timelineMap = new Map<string, { date: string; views: number; reads: number; claps: number }>();
  for (const row of dailyStats) {
    const dateKey = row.date.toISOString().slice(0, 10);
    const existing = timelineMap.get(dateKey);
    if (existing) {
      existing.views += row.views;
      existing.reads += row.reads;
      existing.claps += row.claps;
    } else {
      timelineMap.set(dateKey, {
        date: dateKey,
        views: row.views,
        reads: row.reads,
        claps: row.claps,
      });
    }
  }

  const timeline = Array.from(timelineMap.values());
  const totals = timeline.reduce(
    (acc, day) => ({
      views: acc.views + day.views,
      reads: acc.reads + day.reads,
      claps: acc.claps + day.claps,
    }),
    { views: 0, reads: 0, claps: 0 },
  );

  const stories = articles.map((article) => {
    const storyTotals = article.dailyStats.reduce(
      (acc, item) => ({
        views: acc.views + item.views,
        reads: acc.reads + item.reads,
        claps: acc.claps + item.claps,
      }),
      { views: 0, reads: 0, claps: 0 },
    );

    return {
      id: article.id,
      title: article.title,
      slug: article.slug,
      publishedAt: article.publishedAt,
      readingTimeMins: article.readingTimeMins,
      views: storyTotals.views,
      reads: storyTotals.reads,
      readRatio: calculateReadRatio(storyTotals.views, storyTotals.reads),
      claps: storyTotals.claps,
    };
  });

  return {
    range,
    summary: {
      views: totals.views,
      reads: totals.reads,
      readRatio: calculateReadRatio(totals.views, totals.reads),
      claps: totals.claps,
      totalFollowers: followerCount,
      followerGrowth: newFollowers,
    },
    timeline,
    stories,
  };
}

export async function getStoryStatsById(
  articleId: string,
  authorId: string,
  range: StatsRange,
) {
  const since = getWindowStartDate(range);

  const article = await prisma.article.findUnique({
    where: { id: articleId },
    select: {
      id: true,
      title: true,
      slug: true,
      authorId: true,
      publishedAt: true,
      readingTimeMins: true,
    },
  });

  if (!article) {
    throw new NotFoundError('Story not found');
  }
  if (article.authorId !== authorId) {
    throw new ForbiddenError('You can only view stats for your own stories');
  }

  const dailyStats = await prisma.articleDailyStat.findMany({
    where: { articleId, date: { gte: since } },
    orderBy: { date: 'asc' },
    select: { date: true, views: true, reads: true, claps: true },
  });

  const totals = dailyStats.reduce(
    (acc, day) => ({
      views: acc.views + day.views,
      reads: acc.reads + day.reads,
      claps: acc.claps + day.claps,
    }),
    { views: 0, reads: 0, claps: 0 },
  );

  return {
    range,
    story: {
      id: article.id,
      title: article.title,
      slug: article.slug,
      publishedAt: article.publishedAt,
      readingTimeMins: article.readingTimeMins,
    },
    summary: {
      views: totals.views,
      reads: totals.reads,
      readRatio: calculateReadRatio(totals.views, totals.reads),
      claps: totals.claps,
    },
    timeline: dailyStats.map((day) => ({
      date: day.date.toISOString().slice(0, 10),
      views: day.views,
      reads: day.reads,
      claps: day.claps,
    })),
  };
}

