import { describe, expect, it } from 'vitest';
import {
  AppError,
  BadRequestError,
  ConflictError,
  ForbiddenError,
  NotFoundError,
  UnauthorizedError,
} from './errors.js';

describe('AppError hierarchy', () => {
  it('constructs base AppError with defaults', () => {
    const err = new AppError('Something failed');
    expect(err).toBeInstanceOf(Error);
    expect(err.statusCode).toBe(500);
    expect(err.code).toBe('INTERNAL_ERROR');
    expect(err.message).toBe('Something failed');
  });

  it('constructs specialized HTTP errors with accurate status codes', () => {
    expect(new BadRequestError('Invalid input', { field: 'email' })).toMatchObject({
      statusCode: 400,
      code: 'BAD_REQUEST',
      details: { field: 'email' },
    });
    expect(new UnauthorizedError()).toMatchObject({
      statusCode: 401,
      code: 'UNAUTHORIZED',
    });
    expect(new ForbiddenError()).toMatchObject({
      statusCode: 403,
      code: 'FORBIDDEN',
    });
    expect(new NotFoundError()).toMatchObject({
      statusCode: 404,
      code: 'NOT_FOUND',
    });
    expect(new ConflictError()).toMatchObject({
      statusCode: 409,
      code: 'CONFLICT',
    });
  });
});

