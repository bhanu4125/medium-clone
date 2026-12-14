import type { CookieOptions, NextFunction, Request, Response } from 'express';
import { env } from '../../config/env.js';
import { ConflictError, NotFoundError, UnauthorizedError } from '../../lib/errors.js';
import { prisma } from '../../lib/prisma.js';
import type { AuthenticatedRequest } from '../../middleware/auth.js';
import { signAccessToken } from '../../utils/jwt.js';
import { hashPassword, verifyPassword } from '../../utils/password.js';
import type { LoginInput, RegisterInput } from './auth.schema.js';

const USER_PUBLIC_SELECT = {
  id: true,
  email: true,
  username: true,
  name: true,
  bio: true,
  avatarUrl: true,
  isVerified: true,
  membershipTier: true,
  createdAt: true,
} as const;

function getSessionCookieOptions(): CookieOptions {
  return {
    httpOnly: true,
    sameSite: 'lax',
    secure: env.NODE_ENV === 'production',
    maxAge: 7 * 24 * 60 * 60 * 1000,
    path: '/',
  };
}

export async function registerHandler(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const { email, username, name, password } = req.body as RegisterInput;

    const existing = await prisma.user.findFirst({
      where: {
        OR: [{ email }, { username }],
      },
      select: { email: true, username: true },
    });

    if (existing) {
      const conflictField = existing.email === email ? 'email' : 'username';
      throw new ConflictError(`An account with that ${conflictField} already exists`);
    }

    const passwordHash = await hashPassword(password);

    const user = await prisma.user.create({
      data: {
        email,
        username,
        name,
        passwordHash,
      },
      select: USER_PUBLIC_SELECT,
    });

    const token = signAccessToken({
      sub: user.id,
      email: user.email,
      username: user.username,
    });

    res.cookie(env.COOKIE_NAME, token, getSessionCookieOptions());
    res.status(201).json({ user });
  } catch (error) {
    next(error);
  }
}

export async function loginHandler(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const { email, password } = req.body as LoginInput;

    const userRecord = await prisma.user.findUnique({
      where: { email },
      select: {
        ...USER_PUBLIC_SELECT,
        passwordHash: true,
      },
    });

    if (!userRecord) {
      throw new UnauthorizedError('Invalid email or password');
    }

    const isPasswordValid = await verifyPassword(password, userRecord.passwordHash);
    if (!isPasswordValid) {
      throw new UnauthorizedError('Invalid email or password');
    }

    const { passwordHash: _ignored, ...user } = userRecord;
    const token = signAccessToken({
      sub: user.id,
      email: user.email,
      username: user.username,
    });

    res.cookie(env.COOKIE_NAME, token, getSessionCookieOptions());
    res.status(200).json({ user });
  } catch (error) {
    next(error);
  }
}

export function logoutHandler(_req: Request, res: Response): void {
  res.clearCookie(env.COOKIE_NAME, {
    httpOnly: true,
    sameSite: 'lax',
    secure: env.NODE_ENV === 'production',
    path: '/',
  });
  res.status(200).json({ message: 'Signed out successfully' });
}

export async function getMeHandler(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    if (!req.user) {
      throw new UnauthorizedError();
    }

    const user = await prisma.user.findUnique({
      where: { id: req.user.sub },
      select: {
        ...USER_PUBLIC_SELECT,
        _count: {
          select: {
            followers: true,
            following: true,
            articles: true,
          },
        },
      },
    });

    if (!user) {
      throw new NotFoundError('Authenticated user no longer exists');
    }

    res.status(200).json({ user });
  } catch (error) {
    next(error);
  }
}

