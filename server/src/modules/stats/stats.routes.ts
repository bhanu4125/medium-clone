import { Router } from 'express';
import { requireAuth } from '../../middleware/auth.js';
import { validate } from '../../middleware/validate.js';
import { getStatsOverviewHandler, getStoryStatsHandler } from './stats.controller.js';
import { statsRangeQuerySchema, storyStatsParamsSchema } from './stats.schema.js';

const statsRouter = Router();

statsRouter.use(requireAuth);

statsRouter.get('/overview', validate(statsRangeQuerySchema, 'query'), getStatsOverviewHandler);
statsRouter.get(
  '/stories/:id',
  validate(storyStatsParamsSchema, 'params'),
  validate(statsRangeQuerySchema, 'query'),
  getStoryStatsHandler,
);

export { statsRouter };

