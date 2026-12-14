import { Router } from 'express';
import { optionalAuth, requireAuth } from '../../middleware/auth.js';
import { validate } from '../../middleware/validate.js';
import {
  getPublicProfileHandler,
  getUserPublicListsHandler,
  toggleFollowUserHandler,
  updateProfileHandler,
} from './users.controller.js';
import {
  followParamsSchema,
  updateProfileSchema,
  usernameParamsSchema,
} from './users.schema.js';

const usersRouter = Router();

usersRouter.patch('/profile', requireAuth, validate(updateProfileSchema), updateProfileHandler);
usersRouter.get(
  '/:username',
  optionalAuth,
  validate(usernameParamsSchema, 'params'),
  getPublicProfileHandler,
);
usersRouter.get(
  '/:username/lists',
  optionalAuth,
  validate(usernameParamsSchema, 'params'),
  getUserPublicListsHandler,
);
usersRouter.post(
  '/:id/follow',
  requireAuth,
  validate(followParamsSchema, 'params'),
  toggleFollowUserHandler,
);

export { usersRouter };

