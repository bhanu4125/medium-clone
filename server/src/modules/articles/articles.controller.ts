import type { NextFunction, Response } from 'express';
import type { AuthenticatedRequest } from '../../middleware/auth.js';
import type { FeedQueryInput, StaffPicksQueryInput } from './articles.schema.js';
import { getFeedArticles, getStaffPicks } from './feed.service.js';

export async function getFeedHandler(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const query = req.query as unknown as FeedQueryInput;
    const feed = await getFeedArticles(query, req.user?.sub);
    res.status(200).json(feed);
  } catch (error) {
    next(error);
  }
}

export async function getStaffPicksHandler(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const { limit } = req.query as unknown as StaffPicksQueryInput;
    const items = await getStaffPicks(limit);
    res.status(200).json({ items });
  } catch (error) {
    next(error);
  }
}

