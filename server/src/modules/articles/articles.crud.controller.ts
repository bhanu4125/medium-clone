import type { NextFunction, Response } from 'express';
import { UnauthorizedError } from '../../lib/errors.js';
import type { AuthenticatedRequest } from '../../middleware/auth.js';
import type {
  CreateArticleInput,
  MyStoriesQueryInput,
  PublishArticleInput,
  UpdateArticleInput,
} from './articles.crud.schema.js';
import {
  createDraftArticle,
  getArticleBySlug,
  getMyStories,
  publishArticle,
  updateArticleDraft,
} from './articles.crud.service.js';

export async function createArticleHandler(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    if (!req.user) throw new UnauthorizedError();
    const article = await createDraftArticle(req.user.sub, req.body as CreateArticleInput);
    res.status(201).json({ article });
  } catch (error) {
    next(error);
  }
}

export async function updateArticleHandler(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    if (!req.user) throw new UnauthorizedError();
    const { id } = req.params as { id: string };
    const article = await updateArticleDraft(id, req.user.sub, req.body as UpdateArticleInput);
    res.status(200).json({ article });
  } catch (error) {
    next(error);
  }
}

export async function publishArticleHandler(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    if (!req.user) throw new UnauthorizedError();
    const { id } = req.params as { id: string };
    const article = await publishArticle(id, req.user.sub, req.body as PublishArticleInput);
    res.status(200).json({ article });
  } catch (error) {
    next(error);
  }
}

export async function getArticleBySlugHandler(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const { slug } = req.params as { slug: string };
    const article = await getArticleBySlug(slug, req.user?.sub);
    res.status(200).json({ article });
  } catch (error) {
    next(error);
  }
}

export async function getMyStoriesHandler(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    if (!req.user) throw new UnauthorizedError();
    const { status } = req.query as unknown as MyStoriesQueryInput;
    const stories = await getMyStories(req.user.sub, status);
    res.status(200).json({ stories });
  } catch (error) {
    next(error);
  }
}

