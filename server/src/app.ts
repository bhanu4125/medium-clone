import cookieParser from 'cookie-parser';
import cors from 'cors';
import express, { type Express } from 'express';
import helmet from 'helmet';
import { env } from './config/env.js';
import { NotFoundError } from './lib/errors.js';
import { errorHandler } from './middleware/errorHandler.js';
import { apiRateLimiter } from './middleware/rateLimiter.js';
import { requestLogger } from './middleware/requestLogger.js';
import { articlesRouter } from './modules/articles/articles.routes.js';
import { authRouter } from './modules/auth/auth.routes.js';
import { clapsRouter } from './modules/claps/claps.routes.js';
import { gamesRouter } from './modules/games/games.routes.js';
import { highlightsRouter } from './modules/highlights/highlights.routes.js';
import { listsRouter } from './modules/lists/lists.routes.js';
import { membershipRouter } from './modules/membership/membership.routes.js';
import { notificationsRouter } from './modules/notifications/notifications.routes.js';
import { publicationsRouter } from './modules/publications/publications.routes.js';
import { responsesRouter } from './modules/responses/responses.routes.js';
import { searchRouter } from './modules/search/search.routes.js';
import { statsRouter } from './modules/stats/stats.routes.js';
import { tagsRouter } from './modules/tags/tags.routes.js';
import { usersRouter } from './modules/users/users.routes.js';

export function createApp(): Express {
  const app = express();

  app.use(helmet());
  app.use(
    cors({
      origin: env.CLIENT_URL,
      credentials: true,
    }),
  );
  app.use(express.json({ limit: '1mb' }));
  app.use(cookieParser());
  app.use(requestLogger);
  app.use('/api', apiRateLimiter);

  app.get('/api/health', (_req, res) => {
    res.status(200).json({ status: 'ok', service: 'medium-clone-api' });
  });

  app.use('/api/auth', authRouter);
  app.use('/api/users', usersRouter);
  app.use('/api/articles', articlesRouter);
  app.use('/api/articles', clapsRouter);
  app.use('/api/lists', listsRouter);
  app.use('/api/search', searchRouter);
  app.use('/api/games', gamesRouter);
  app.use('/api/stats', statsRouter);
  app.use('/api/publications', publicationsRouter);
  app.use('/api/membership', membershipRouter);
  app.use('/api/tags', tagsRouter);
  app.use('/api/notifications', notificationsRouter);
  app.use('/api', highlightsRouter);
  app.use('/api', responsesRouter);

  app.use((_req, _res, next) => {
    next(new NotFoundError('API endpoint not found'));
  });

  app.use(errorHandler);

  return app;
}

