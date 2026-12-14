import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { env } from '../../config/env.js';
import { requireAuth } from '../../middleware/auth.js';
import { validate } from '../../middleware/validate.js';
import { clapArticleHandler } from './claps.controller.js';
import { clapBodySchema, clapParamsSchema } from './claps.schema.js';

const clapRateLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: env.NODE_ENV === 'test' ? 1000 : 60,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    error: {
      code: 'CLAP_RATE_LIMIT',
      message: 'Slow down! Too many clap requests.',
    },
  },
});

const clapsRouter = Router();

clapsRouter.post(
  '/:id/clap',
  requireAuth,
  clapRateLimiter,
  validate(clapParamsSchema, 'params'),
  validate(clapBodySchema),
  clapArticleHandler,
);

export { clapsRouter };

