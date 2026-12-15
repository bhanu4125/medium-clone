import type { NextFunction, Request, Response } from 'express';
import { describe, expect, it, vi } from 'vitest';
import { requestLogger } from './requestLogger.js';

describe('requestLogger middleware', () => {
  it('registers finish listener and calls next immediately', () => {
    const req = { method: 'GET', originalUrl: '/api/health' } as Request;
    const res = { on: vi.fn(), statusCode: 200 } as unknown as Response;
    const next = vi.fn() as NextFunction;

    requestLogger(req, res, next);
    expect(res.on).toHaveBeenCalledWith('finish', expect.any(Function));
    expect(next).toHaveBeenCalledWith();
  });
});
