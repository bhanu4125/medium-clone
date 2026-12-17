import type { NextFunction, Request, Response } from 'express';
import { describe, expect, it, vi } from 'vitest';
import { requestTimeoutHeader } from './timeoutGuard.js';

describe('requestTimeoutHeader middleware', () => {
  it('sets X-Request-Timeout-Ms header and calls next', () => {
    const res = { setHeader: vi.fn() } as unknown as Response;
    const next = vi.fn() as NextFunction;

    requestTimeoutHeader(10000)({} as Request, res, next);
    expect(res.setHeader).toHaveBeenCalledWith('X-Request-Timeout-Ms', '10000');
    expect(next).toHaveBeenCalledWith();
  });
});
