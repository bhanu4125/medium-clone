import { Router, type NextFunction, type Request, type Response } from 'express';
import { prisma } from '../../lib/prisma.js';

const publicationsListRouter = Router();

publicationsListRouter.get('/', async (_req: Request, res: Response, next: NextFunction) => {
  try {
    const publications = await prisma.publication.findMany({
      take: 20,
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        name: true,
        slug: true,
        tagline: true,
        avatarUrl: true,
        _count: { select: { followers: true, articles: true } },
      },
    });
    res.status(200).json({ publications });
  } catch (error) {
    next(error);
  }
});

export { publicationsListRouter };
