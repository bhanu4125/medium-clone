import type { NextFunction, Response } from 'express';
import { UnauthorizedError } from '../../lib/errors.js';
import type { AuthenticatedRequest } from '../../middleware/auth.js';
import type { ClapBodyInput, ClapParamsInput } from './claps.schema.js';
import { addArticleClap } from './claps.service.js';

export async function clapArticleHandler(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    if (!req.user) {
      throw new UnauthorizedError();
    }

    const { id: articleId } = req.params as unknown as ClapParamsInput;
    const { increment } = req.body as ClapBodyInput;

    const result = await addArticleClap(articleId, req.user.sub, increment);
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
}

