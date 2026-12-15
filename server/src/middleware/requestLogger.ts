import type { NextFunction, Request, Response } from 'express';
import { env } from '../config/env.js';

export function requestLogger(req: Request, res: Response, next: NextFunction): void {
  const startMs = Date.now();
  res.on('finish', () => {
    if (env.NODE_ENV === 'test') return;
    const durationMs = Date.now() - startMs;
    console.warn(`${req.method} ${req.originalUrl} ${res.statusCode} ${durationMs}ms`);
  });
  next();
}
