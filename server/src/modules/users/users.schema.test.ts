import { describe, expect, it } from 'vitest';
import { followParamsSchema, updateProfileSchema, usernameParamsSchema } from './users.schema.js';

describe('users schemas', () => {
  it('validates partial profile updates', () => {
    const parsed = updateProfileSchema.parse({
      name: '  Elena Rostova  ',
      bio: 'Systems architect',
    });
    expect(parsed).toEqual({
      name: 'Elena Rostova',
      bio: 'Systems architect',
    });
  });

  it('rejects empty profile update payloads', () => {
    const result = updateProfileSchema.safeParse({});
    expect(result.success).toBe(false);
  });

  it('validates follow target user ID params and username params', () => {
    expect(followParamsSchema.parse({ id: 'user_42' })).toEqual({ id: 'user_42' });
    expect(followParamsSchema.safeParse({ id: '   ' }).success).toBe(false);
    expect(usernameParamsSchema.parse({ username: 'ElenaRostova' })).toEqual({
      username: 'elenarostova',
    });
  });
});

