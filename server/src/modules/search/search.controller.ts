import type { NextFunction, Request, Response } from 'express';
import type { SearchQueryInput } from './search.schema.js';
import { executeGlobalSearch } from './search.service.js';

export async function searchHandler(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const { q, limit } = req.query as unknown as SearchQueryInput;
    const results = await executeGlobalSearch(q, limit);
    res.status(200).json(results);
  } catch (error) {
    next(error);
  }
}

