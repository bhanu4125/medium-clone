import { Router } from 'express';
import { optionalAuth, requireAuth } from '../../middleware/auth.js';
import { validate } from '../../middleware/validate.js';
import {
  clapResponseHandler,
  createResponseHandler,
  getArticleResponsesHandler,
} from './responses.controller.js';
import {
  clapResponseSchema,
  createResponseSchema,
  getResponsesQuerySchema,
  responseArticleParamsSchema,
  responseIdParamsSchema,
} from './responses.schema.js';

const responsesRouter = Router();

responsesRouter.get(
  '/articles/:id/responses',
  optionalAuth,
  validate(responseArticleParamsSchema, 'params'),
  validate(getResponsesQuerySchema, 'query'),
  getArticleResponsesHandler,
);

responsesRouter.post(
  '/articles/:id/responses',
  requireAuth,
  validate(responseArticleParamsSchema, 'params'),
  validate(createResponseSchema),
  createResponseHandler,
);

responsesRouter.post(
  '/responses/:id/clap',
  requireAuth,
  validate(responseIdParamsSchema, 'params'),
  validate(clapResponseSchema),
  clapResponseHandler,
);

export { responsesRouter };

