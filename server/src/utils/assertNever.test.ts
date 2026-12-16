import { describe, expect, it } from 'vitest';
import { assertNever } from './assertNever.js';

describe('assertNever', () => {
  it('throws descriptive error when reached at runtime', () => {
    expect(() => assertNever('UNKNOWN' as never, 'Invalid tab')).toThrow(
      'Invalid tab: UNKNOWN',
    );
  });
});
