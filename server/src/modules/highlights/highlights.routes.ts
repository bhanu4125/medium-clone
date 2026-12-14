import { Router } from 'express';
import { optionalAuth, requireAuth } from '../../middleware/auth.js';
import { validate } from '../../middleware/validate.js';
import {
  createHighlightHandler,
  deleteHighlightHandler,
  getArticleHighlightsHandler,
} from './highlights.controller.js';
import {
  createHighlightSchema,
  highlightArticleParamsSchema,
  highlightIdParamsSchema,
} from './highlights.schema.js';

const highlightsRouter = Router();

highlightsRouter.get(
  '/articles/:id/highlights',
  optionalAuth,
  validate(highlightArticleParamsSchema, 'params'),
  getArticleHighlightsHandler,
);

highlightsRouter.post(
  '/articles/:id/highlights',
  requireAuth,
  validate(highlightArticleParamsSchema, 'params'),
  validate(createHighlightSchema),
  createHighlightHandler,
);

highlightsRouter.delete(
  '/highlights/:id',
  requireAuth,
  validate(highlightIdParamsSchema, 'params'),
  deleteHighlightHandler,
);

export { highlightsRouter };

