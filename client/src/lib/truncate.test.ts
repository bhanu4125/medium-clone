import { describe, expect, it } from 'vitest';
import { truncateText } from './truncate';

describe('truncateText', () => {
  it('truncates cleanly at word boundary with ellipsis', () => {
    expect(truncateText('Short title', 50)).toBe('Short title');
    expect(truncateText('Designing dark editorial interfaces that breathe easily', 28)).toBe(
      'Designing dark editorial…',
    );
  });
});
