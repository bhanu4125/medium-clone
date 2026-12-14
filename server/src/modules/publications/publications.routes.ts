import { Router } from 'express';
import { optionalAuth, requireAuth } from '../../middleware/auth.js';
import { validate } from '../../middleware/validate.js';
import {
  createPublicationHandler,
  getPublicationBySlugHandler,
  toggleFollowPublicationHandler,
} from './publications.controller.js';
import {
  createPublicationSchema,
  publicationIdParamsSchema,
  publicationSlugParamsSchema,
  publicationStoriesQuerySchema,
} from './publications.schema.js';

const publicationsRouter = Router();

publicationsRouter.get(
  '/:slug',
  optionalAuth,
  validate(publicationSlugParamsSchema, 'params'),
  validate(publicationStoriesQuerySchema, 'query'),
  getPublicationBySlugHandler,
);

publicationsRouter.post(
  '/',
  requireAuth,
  validate(createPublicationSchema),
  createPublicationHandler,
);

publicationsRouter.post(
  '/:id/follow',
  requireAuth,
  validate(publicationIdParamsSchema, 'params'),
  toggleFollowPublicationHandler,
);

export { publicationsRouter };

