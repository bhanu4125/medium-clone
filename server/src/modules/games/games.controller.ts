import type { NextFunction, Response } from 'express';
import { UnauthorizedError } from '../../lib/errors.js';
import { prisma } from '../../lib/prisma.js';
import type { AuthenticatedRequest } from '../../middleware/auth.js';
import type { SubmitGameScoreInput } from './games.schema.js';

export async function submitGameScoreHandler(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    if (!req.user) {
      throw new UnauthorizedError();
    }

    const { gameType, score, won } = req.body as SubmitGameScoreInput;

    const latestScore = await prisma.gameScore.findFirst({
      where: {
        userId: req.user.sub,
        gameType,
      },
      orderBy: { playedAt: 'desc' },
      select: { streak: true },
    });

    const nextStreak = won ? (latestScore?.streak ?? 0) + 1 : 0;

    const record = await prisma.gameScore.create({
      data: {
        userId: req.user.sub,
        gameType,
        score,
        won,
        streak: nextStreak,
      },
    });

    res.status(201).json({
      gameScore: record,
      streak: nextStreak,
    });
  } catch (error) {
    next(error);
  }
}

