import { describe, expect, it } from 'vitest';
import { safeJsonParse } from './safeJson.js';

describe('safeJsonParse', () => {
  it('parses valid JSON and returns fallback on malformed input', () => {
    expect(safeJsonParse('{"ok":true}', { ok: false })).toEqual({ ok: true });
    expect(safeJsonParse('{bad-json', { ok: false })).toEqual({ ok: false });
  });
});
