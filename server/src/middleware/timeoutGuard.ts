import type { NextFunction, Request, Response } from 'express';

export function requestTimeoutHeader(timeoutMs = 15000) {
  return (_req: Request, res: Response, next: NextFunction): void => {
    res.setHeader('X-Request-Timeout-Ms', String(timeoutMs));
    next();
  };
}
