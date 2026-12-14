import type { NextFunction, Request, Response } from 'express';
import { describe, expect, it, vi } from 'vitest';
import { z } from 'zod';
import { BadRequestError, NotFoundError } from '../lib/errors.js';
import { errorHandler } from './errorHandler.js';

function createMockResponse(): Response {
  const res = {
    status: vi.fn().mockReturnThis(),
    json: vi.fn().mockReturnThis(),
  };
  return res as unknown as Response;
}

describe('errorHandler middleware', () => {
  const req = {} as Request;
  const next = vi.fn() as NextFunction;

  it('serializes AppError instances with status code and details', () => {
    const res = createMockResponse();
    errorHandler(new BadRequestError('Invalid email', { field: 'email' }), req, res, next);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith({
      error: {
        code: 'BAD_REQUEST',
        message: 'Invalid email',
        details: { field: 'email' },
      },
    });
  });

  it('omits details when AppError has no details', () => {
    const res = createMockResponse();
    errorHandler(new NotFoundError('User not found'), req, res, next);

    expect(res.status).toHaveBeenCalledWith(404);
    expect(res.json).toHaveBeenCalledWith({
      error: {
        code: 'NOT_FOUND',
        message: 'User not found',
      },
    });
  });

  it('formats ZodError into 400 VALIDATION_ERROR', () => {
    const res = createMockResponse();
    const result = z.object({ email: z.string().email() }).safeParse({ email: 'bad' });
    if (result.success) throw new Error('Expected validation failure');

    errorHandler(result.error, req, res, next);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith({
      error: {
        code: 'VALIDATION_ERROR',
        message: 'Request validation failed',
        details: [{ path: 'email', message: 'Invalid email' }],
      },
    });
  });

  it('returns 500 INTERNAL_ERROR for unknown errors', () => {
    const res = createMockResponse();
    errorHandler(new Error('Database crashed'), req, res, next);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.json).toHaveBeenCalledWith({
      error: {
        code: 'INTERNAL_ERROR',
        message: 'An unexpected error occurred',
      },
    });
  });
});

