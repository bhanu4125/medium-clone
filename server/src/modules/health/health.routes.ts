import { Router, type Request, type Response } from 'express';

const healthRouter = Router();

healthRouter.get('/details', (_req: Request, res: Response) => {
  const mem = process.memoryUsage();
  res.status(200).json({
    status: 'ok',
    uptimeSeconds: Math.round(process.uptime()),
    rssMb: Math.round(mem.rss / (1024 * 1024)),
  });
});

export { healthRouter };
