import { describe, expect, it } from 'vitest';
import { signAccessToken, verifyAccessToken } from './jwt.js';

describe('jwt utilities', () => {
  it('signs and verifies an access token payload', () => {
    const token = signAccessToken({
      sub: 'user_123',
      email: 'elena@medium.local',
      username: 'elenarostova',
    });

    const verified = verifyAccessToken(token);
    expect(verified).toEqual({
      sub: 'user_123',
      email: 'elena@medium.local',
      username: 'elenarostova',
    });
  });

  it('throws when verifying a tampered or malformed token', () => {
    expect(() => verifyAccessToken('not.a.valid.token')).toThrow();
  });
});

