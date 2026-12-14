import type { NextFunction, Response } from 'express';
import { UnauthorizedError } from '../../lib/errors.js';
import type { AuthenticatedRequest } from '../../middleware/auth.js';
import type { StatsRangeQueryInput } from './stats.schema.js';
import { getCreatorStatsOverview, getStoryStatsById } from './stats.service.js';

export async function getStatsOverviewHandler(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    if (!req.user) throw new UnauthorizedError();
    const { range } = req.query as unknown as StatsRangeQueryInput;
    const stats = await getCreatorStatsOverview(req.user.sub, range);
    res.status(200).json(stats);
  } catch (error) {
    next(error);
  }
}

export async function getStoryStatsHandler(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    if (!req.user) throw new UnauthorizedError();
    const { id } = req.params as { id: string };
    const { range } = req.query as unknown as StatsRangeQueryInput;
    const stats = await getStoryStatsById(id, req.user.sub, range);
    res.status(200).json(stats);
  } catch (error) {
    next(error);
  }
}

