import { describe, expect, it } from 'vitest';
import { isSafeHttpUrl } from './urlSafe.js';

describe('isSafeHttpUrl', () => {
  it('accepts http/https URLs and rejects javascript: or invalid strings', () => {
    expect(isSafeHttpUrl('https://medium.com/story')).toBe(true);
    expect(isSafeHttpUrl('javascript:alert(1)')).toBe(false);
    expect(isSafeHttpUrl('not a url')).toBe(false);
  });
});
