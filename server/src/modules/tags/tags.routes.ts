import { Router, type NextFunction, type Request, type Response } from 'express';
import { prisma } from '../../lib/prisma.js';

const tagsRouter = Router();

tagsRouter.get('/trending', async (_req: Request, res: Response, next: NextFunction) => {
  try {
    const tags = await prisma.tag.findMany({
      take: 10,
      orderBy: { articles: { _count: 'desc' } },
      select: {
        id: true,
        name: true,
        slug: true,
        _count: { select: { articles: true } },
      },
    });
    res.status(200).json({ tags });
  } catch (error) {
    next(error);
  }
});

export { tagsRouter };
