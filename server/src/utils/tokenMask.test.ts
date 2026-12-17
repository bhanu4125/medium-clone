import { describe, expect, it } from 'vitest';
import { maskEmailForLog } from './tokenMask.js';

describe('maskEmailForLog', () => {
  it('masks email local part while preserving domain', () => {
    expect(maskEmailForLog('elena@medium.local')).toBe('el***@medium.local');
    expect(maskEmailForLog('invalid')).toBe('***');
  });
});
