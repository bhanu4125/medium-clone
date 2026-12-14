import { Router } from 'express';
import { optionalAuth, requireAuth } from '../../middleware/auth.js';
import { validate } from '../../middleware/validate.js';
import { getFeedHandler, getStaffPicksHandler } from './articles.controller.js';
import {
  createArticleHandler,
  getArticleBySlugHandler,
  getMyStoriesHandler,
  publishArticleHandler,
  updateArticleHandler,
} from './articles.crud.controller.js';
import {
  articleIdParamsSchema,
  articleSlugParamsSchema,
  createArticleSchema,
  myStoriesQuerySchema,
  publishArticleSchema,
  updateArticleSchema,
} from './articles.crud.schema.js';
import { feedQuerySchema, staffPicksQuerySchema } from './articles.schema.js';

const articlesRouter = Router();

articlesRouter.get('/feed', optionalAuth, validate(feedQuerySchema, 'query'), getFeedHandler);
articlesRouter.get(
  '/staff-picks',
  validate(staffPicksQuerySchema, 'query'),
  getStaffPicksHandler,
);
articlesRouter.get(
  '/me/stories',
  requireAuth,
  validate(myStoriesQuerySchema, 'query'),
  getMyStoriesHandler,
);
articlesRouter.get(
  '/slug/:slug',
  optionalAuth,
  validate(articleSlugParamsSchema, 'params'),
  getArticleBySlugHandler,
);
articlesRouter.post('/', requireAuth, validate(createArticleSchema), createArticleHandler);
articlesRouter.patch(
  '/:id',
  requireAuth,
  validate(articleIdParamsSchema, 'params'),
  validate(updateArticleSchema),
  updateArticleHandler,
);
articlesRouter.post(
  '/:id/publish',
  requireAuth,
  validate(articleIdParamsSchema, 'params'),
  validate(publishArticleSchema),
  publishArticleHandler,
);

export { articlesRouter };

