import type { NextFunction, Request, Response } from 'express';
import { describe, expect, it, vi } from 'vitest';
import { z, ZodError } from 'zod';
import { validate } from './validate.js';

describe('validate middleware', () => {
  const schema = z.object({
    name: z.string().trim().min(2),
  });

  it('parses valid request body and calls next with no error', () => {
    const req = { body: { name: '  Elena  ' } } as Request;
    const res = {} as Response;
    const next = vi.fn() as NextFunction;

    validate(schema)(req, res, next);

    expect(req.body).toEqual({ name: 'Elena' });
    expect(next).toHaveBeenCalledWith();
  });

  it('forwards ZodError to next when validation fails', () => {
    const req = { body: { name: 'A' } } as Request;
    const res = {} as Response;
    const next = vi.fn() as NextFunction;

    validate(schema)(req, res, next);

    expect(next).toHaveBeenCalledTimes(1);
    const passedError = (next as ReturnType<typeof vi.fn>).mock.calls[0]?.[0];
    expect(passedError).toBeInstanceOf(ZodError);
  });

  it('supports validating query and params targets', () => {
    const req = { params: { name: 'Marcus' } } as unknown as Request;
    const res = {} as Response;
    const next = vi.fn() as NextFunction;

    validate(schema, 'params')(req, res, next);
    expect(req.params).toEqual({ name: 'Marcus' });
    expect(next).toHaveBeenCalledWith();
  });
});

