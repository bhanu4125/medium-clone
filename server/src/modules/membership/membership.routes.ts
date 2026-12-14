import { Router } from 'express';
import { requireAuth } from '../../middleware/auth.js';
import { validate } from '../../middleware/validate.js';
import { upgradeMembershipHandler } from './membership.controller.js';
import { upgradeMembershipSchema } from './membership.schema.js';

const membershipRouter = Router();

membershipRouter.post(
  '/upgrade',
  requireAuth,
  validate(upgradeMembershipSchema),
  upgradeMembershipHandler,
);

export { membershipRouter };

