import { describe, expect, it } from 'vitest';
import { clampNumber } from './clamp.js';

describe('clampNumber', () => {
  it('clamps values within inclusive bounds', () => {
    expect(clampNumber(-5, 1, 50)).toBe(1);
    expect(clampNumber(75, 1, 50)).toBe(50);
    expect(clampNumber(24, 1, 50)).toBe(24);
  });
});
