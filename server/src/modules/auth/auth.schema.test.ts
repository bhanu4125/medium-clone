import { describe, expect, it } from 'vitest';
import { loginSchema, registerSchema } from './auth.schema.js';

describe('auth schemas', () => {
  it('normalizes and validates register payloads', () => {
    const parsed = registerSchema.parse({
      email: '  Elena@Medium.Local ',
      username: 'Elena_Rostova',
      name: '  Elena Rostova  ',
      password: 'StrongPassword123!',
    });

    expect(parsed).toEqual({
      email: 'elena@medium.local',
      username: 'elena_rostova',
      name: 'Elena Rostova',
      password: 'StrongPassword123!',
    });
  });

  it('rejects invalid usernames and short passwords', () => {
    const result = registerSchema.safeParse({
      email: 'user@medium.local',
      username: 'bad-user!',
      name: 'User',
      password: '123',
    });
    expect(result.success).toBe(false);
  });

  it('validates login payloads', () => {
    const parsed = loginSchema.parse({
      email: 'DEMO@medium.local',
      password: 'MediumDemo2026!',
    });
    expect(parsed.email).toBe('demo@medium.local');
  });
});

