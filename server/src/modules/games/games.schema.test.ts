import { describe, expect, it } from 'vitest';
import { submitGameScoreSchema } from './games.schema.js';

describe('games schemas', () => {
  it('validates CONNECTIONS and TRIVIA score submissions', () => {
    const parsed = submitGameScoreSchema.parse({
      gameType: 'CONNECTIONS',
      score: 400,
    });
    expect(parsed).toEqual({
      gameType: 'CONNECTIONS',
      score: 400,
      won: true,
    });
  });

  it('rejects negative scores and unsupported game types', () => {
    expect(submitGameScoreSchema.safeParse({ gameType: 'CHESS', score: 100 }).success).toBe(
      false,
    );
    expect(submitGameScoreSchema.safeParse({ gameType: 'TRIVIA', score: -10 }).success).toBe(
      false,
    );
  });
});

