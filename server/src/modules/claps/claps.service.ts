import { BadRequestError, NotFoundError } from '../../lib/errors.js';
import { prisma } from '../../lib/prisma.js';

export const MAX_CLAPS_PER_USER = 50;

export interface ClapResult {
  articleId: string;
  userClaps: number;
  totalClaps: number;
  remainingClaps: number;
}

export async function addArticleClap(
  articleId: string,
  userId: string,
  increment: number,
): Promise<ClapResult> {
  return prisma.$transaction(async (tx) => {
    const article = await tx.article.findUnique({
      where: { id: articleId },
      select: { id: true },
    });

    if (!article) {
      throw new NotFoundError('Article not found');
    }

    const existing = await tx.clap.findUnique({
      where: {
        userId_articleId: { userId, articleId },
      },
      select: { id: true, count: true },
    });

    const currentCount = existing?.count ?? 0;
    if (currentCount >= MAX_CLAPS_PER_USER) {
      throw new BadRequestError(`Maximum of ${MAX_CLAPS_PER_USER} claps reached for this story`);
    }

    const nextCount = Math.min(MAX_CLAPS_PER_USER, currentCount + increment);

    if (existing) {
      await tx.clap.update({
        where: { id: existing.id },
        data: { count: nextCount },
      });
    } else {
      await tx.clap.create({
        data: {
          userId,
          articleId,
          count: nextCount,
        },
      });
    }

    const aggregate = await tx.clap.aggregate({
      where: { articleId },
      _sum: { count: true },
    });

    return {
      articleId,
      userClaps: nextCount,
      totalClaps: aggregate._sum.count ?? nextCount,
      remainingClaps: MAX_CLAPS_PER_USER - nextCount,
    };
  });
}

