import { Router, type NextFunction, type Response } from 'express';
import { ForbiddenError, NotFoundError, UnauthorizedError } from '../../lib/errors.js';
import { prisma } from '../../lib/prisma.js';
import { requireAuth, type AuthenticatedRequest } from '../../middleware/auth.js';
import { validate } from '../../middleware/validate.js';
import { listIdParamsSchema } from './lists.schema.js';

const listsDeleteRouter = Router();

listsDeleteRouter.delete(
  '/:id',
  requireAuth,
  validate(listIdParamsSchema, 'params'),
  async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
      if (!req.user) throw new UnauthorizedError();
      const { id } = req.params as { id: string };

      const list = await prisma.readingList.findUnique({
        where: { id },
        select: { id: true, userId: true },
      });

      if (!list) throw new NotFoundError('Reading list not found');
      if (list.userId !== req.user.sub) {
        throw new ForbiddenError('You can only delete your own reading lists');
      }

      await prisma.readingList.delete({ where: { id } });
      res.status(200).json({ deleted: true, id });
    } catch (error) {
      next(error);
    }
  },
);

export { listsDeleteRouter };
