import { describe, expect, it } from 'vitest';
import { computeWeakEtag } from './etag.js';

describe('computeWeakEtag', () => {
  it('produces deterministic weak ETag strings', () => {
    const first = computeWeakEtag('{"id":"1"}');
    const second = computeWeakEtag('{"id":"1"}');
    expect(first).toBe(second);
    expect(first).toMatch(/^W\/"[a-f0-9]{16}"$/);
  });
});
