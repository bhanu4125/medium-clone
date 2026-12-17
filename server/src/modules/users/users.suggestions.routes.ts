import { Router, type NextFunction, type Response } from 'express';
import { prisma } from '../../lib/prisma.js';
import { optionalAuth, type AuthenticatedRequest } from '../../middleware/auth.js';

const usersSuggestionsRouter = Router();

usersSuggestionsRouter.get(
  '/suggestions/who-to-follow',
  optionalAuth,
  async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
      const users = await prisma.user.findMany({
        where: req.user ? { id: { not: req.user.sub } } : {},
        take: 5,
        orderBy: { followers: { _count: 'desc' } },
        select: {
          id: true,
          name: true,
          username: true,
          bio: true,
          avatarUrl: true,
          isVerified: true,
        },
      });
      res.status(200).json({ suggestions: users });
    } catch (error) {
      next(error);
    }
  },
);

export { usersSuggestionsRouter };
