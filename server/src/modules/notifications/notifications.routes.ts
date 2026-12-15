import { Router, type NextFunction, type Response } from 'express';
import { UnauthorizedError } from '../../lib/errors.js';
import { prisma } from '../../lib/prisma.js';
import { requireAuth, type AuthenticatedRequest } from '../../middleware/auth.js';

const notificationsRouter = Router();

notificationsRouter.use(requireAuth);

notificationsRouter.get('/', async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    if (!req.user) throw new UnauthorizedError();
    const notifications = await prisma.notification.findMany({
      where: { userId: req.user.sub },
      orderBy: { createdAt: 'desc' },
      take: 25,
      include: {
        actor: { select: { id: true, name: true, username: true, avatarUrl: true } },
      },
    });
    res.status(200).json({ notifications });
  } catch (error) {
    next(error);
  }
});

notificationsRouter.patch(
  '/read-all',
  async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
      if (!req.user) throw new UnauthorizedError();
      const result = await prisma.notification.updateMany({
        where: { userId: req.user.sub, isRead: false },
        data: { isRead: true },
      });
      res.status(200).json({ markedRead: result.count });
    } catch (error) {
      next(error);
    }
  },
);

export { notificationsRouter };
