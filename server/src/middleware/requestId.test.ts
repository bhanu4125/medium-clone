import type { NextFunction, Request, Response } from 'express';
import { describe, expect, it, vi } from 'vitest';
import { requestIdMiddleware } from './requestId.js';

describe('requestIdMiddleware', () => {
  it('preserves incoming X-Request-Id or generates a UUID', () => {
    const res = { setHeader: vi.fn() } as unknown as Response;
    const next = vi.fn() as NextFunction;

    requestIdMiddleware({ headers: { 'x-request-id': 'req-123' } } as unknown as Request, res, next);
    expect(res.setHeader).toHaveBeenCalledWith('X-Request-Id', 'req-123');

    requestIdMiddleware({ headers: {} } as unknown as Request, res, next);
    expect(res.setHeader).toHaveBeenCalledWith('X-Request-Id', expect.any(String));
  });
});
