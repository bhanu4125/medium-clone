import { describe, expect, it } from 'vitest';
import { extractInitials } from './initials';

describe('extractInitials', () => {
  it('extracts one or two uppercase initials with M fallback', () => {
    expect(extractInitials('')).toBe('M');
    expect(extractInitials('Elena')).toBe('E');
    expect(extractInitials('Elena Rostova')).toBe('ER');
  });
});
