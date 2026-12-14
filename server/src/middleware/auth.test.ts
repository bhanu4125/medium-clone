import type { NextFunction, Response } from 'express';
import { describe, expect, it, vi } from 'vitest';
import { env } from '../config/env.js';
import { UnauthorizedError } from '../lib/errors.js';
import { signAccessToken } from '../utils/jwt.js';
import { optionalAuth, requireAuth, type AuthenticatedRequest } from './auth.js';

describe('requireAuth middleware', () => {
  const res = {} as Response;

  it('authenticates using HTTP-only session cookie', () => {
    const token = signAccessToken({
      sub: 'user_1',
      email: 'alex@medium.local',
      username: 'alex',
    });
    const req = {
      cookies: { [env.COOKIE_NAME]: token },
      headers: {},
    } as unknown as AuthenticatedRequest;
    const next = vi.fn() as NextFunction;

    requireAuth(req, res, next);

    expect(req.user).toEqual({
      sub: 'user_1',
      email: 'alex@medium.local',
      username: 'alex',
    });
    expect(next).toHaveBeenCalledWith();
  });

  it('authenticates using Bearer Authorization header', () => {
    const token = signAccessToken({
      sub: 'user_2',
      email: 'elena@medium.local',
      username: 'elena',
    });
    const req = {
      cookies: {},
      headers: { authorization: `Bearer ${token}` },
    } as unknown as AuthenticatedRequest;
    const next = vi.fn() as NextFunction;

    requireAuth(req, res, next);

    expect(req.user?.sub).toBe('user_2');
    expect(next).toHaveBeenCalledWith();
  });

  it('forwards UnauthorizedError when token is missing or invalid', () => {
    const reqMissing = { cookies: {}, headers: {} } as unknown as AuthenticatedRequest;
    const nextMissing = vi.fn() as NextFunction;
    requireAuth(reqMissing, res, nextMissing);
    expect((nextMissing as ReturnType<typeof vi.fn>).mock.calls[0]?.[0]).toBeInstanceOf(
      UnauthorizedError,
    );

    const reqInvalid = {
      cookies: { [env.COOKIE_NAME]: 'bad-token' },
      headers: {},
    } as unknown as AuthenticatedRequest;
    const nextInvalid = vi.fn() as NextFunction;
    requireAuth(reqInvalid, res, nextInvalid);
    expect((nextInvalid as ReturnType<typeof vi.fn>).mock.calls[0]?.[0]).toBeInstanceOf(
      UnauthorizedError,
    );
  });

  describe('optionalAuth middleware', () => {
    it('attaches user when token is valid and proceeds without error when missing', () => {
      const token = signAccessToken({
        sub: 'user_opt',
        email: 'opt@medium.local',
        username: 'optuser',
      });
      const reqValid = {
        cookies: { [env.COOKIE_NAME]: token },
        headers: {},
      } as unknown as AuthenticatedRequest;
      const nextValid = vi.fn() as NextFunction;

      optionalAuth(reqValid, res, nextValid);
      expect(reqValid.user?.sub).toBe('user_opt');
      expect(nextValid).toHaveBeenCalledWith();

      const reqEmpty = { cookies: {}, headers: {} } as unknown as AuthenticatedRequest;
      const nextEmpty = vi.fn() as NextFunction;
      optionalAuth(reqEmpty, res, nextEmpty);
      expect(reqEmpty.user).toBeUndefined();
      expect(nextEmpty).toHaveBeenCalledWith();
    });
  });
});

