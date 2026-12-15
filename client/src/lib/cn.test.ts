import { describe, expect, it } from 'vitest';
import { cn } from './cn';

describe('cn utility', () => {
  it('merges conditional class names and resolves Tailwind conflicts', () => {
    const includeHidden = false;
    expect(cn('px-4 py-2', includeHidden && 'hidden', 'px-6')).toBe('py-2 px-6');
  });
});

