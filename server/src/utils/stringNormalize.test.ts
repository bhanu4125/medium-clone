import { describe, expect, it } from 'vitest';
import { collapseWhitespace, normalizeHandle } from './stringNormalize.js';

describe('stringNormalize utilities', () => {
  it('normalizes handles and collapses whitespace', () => {
    expect(normalizeHandle(' @ElenaRostova ')).toBe('elenarostova');
    expect(collapseWhitespace('  Hello   Editorial   World  ')).toBe('Hello Editorial World');
  });
});
