import { Router } from 'express';
import { requireAuth } from '../../middleware/auth.js';
import { validate } from '../../middleware/validate.js';
import { submitGameScoreHandler } from './games.controller.js';
import { submitGameScoreSchema } from './games.schema.js';

const gamesRouter = Router();

gamesRouter.post('/score', requireAuth, validate(submitGameScoreSchema), submitGameScoreHandler);

export { gamesRouter };

