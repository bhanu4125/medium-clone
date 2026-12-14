import { Router } from 'express';
import { requireAuth } from '../../middleware/auth.js';
import { authRateLimiter } from '../../middleware/rateLimiter.js';
import { validate } from '../../middleware/validate.js';
import {
  getMeHandler,
  loginHandler,
  logoutHandler,
  registerHandler,
} from './auth.controller.js';
import { loginSchema, registerSchema } from './auth.schema.js';

const authRouter = Router();

authRouter.post('/register', authRateLimiter, validate(registerSchema), registerHandler);
authRouter.post('/login', authRateLimiter, validate(loginSchema), loginHandler);
authRouter.post('/logout', logoutHandler);
authRouter.get('/me', requireAuth, getMeHandler);

export { authRouter };

