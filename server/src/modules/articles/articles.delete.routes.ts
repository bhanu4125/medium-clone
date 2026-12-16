import { Router, type NextFunction, type Response } from 'express';
import { ForbiddenError, NotFoundError, UnauthorizedError } from '../../lib/errors.js';
import { prisma } from '../../lib/prisma.js';
import { requireAuth, type AuthenticatedRequest } from '../../middleware/auth.js';
import { validate } from '../../middleware/validate.js';
import { articleIdParamsSchema } from './articles.crud.schema.js';

const articlesDeleteRouter = Router();

articlesDeleteRouter.delete(
  '/:id',
  requireAuth,
  validate(articleIdParamsSchema, 'params'),
  async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
      if (!req.user) throw new UnauthorizedError();
      const { id } = req.params as { id: string };

      const existing = await prisma.article.findUnique({
        where: { id },
        select: { id: true, authorId: true },
      });

      if (!existing) throw new NotFoundError('Article not found');
      if (existing.authorId !== req.user.sub) {
        throw new ForbiddenError('You can only delete your own stories');
      }

      await prisma.article.delete({ where: { id } });
      res.status(200).json({ deleted: true, id });
    } catch (error) {
      next(error);
    }
  },
);

export { articlesDeleteRouter };
