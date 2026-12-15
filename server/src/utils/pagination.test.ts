import { describe, expect, it } from 'vitest';
import { buildCursorPage } from './pagination.js';

describe('buildCursorPage', () => {
  it('slices overflow item and computes nextCursor when hasMore is true', () => {
    const page = buildCursorPage([{ id: '1' }, { id: '2' }, { id: '3' }], 2);
    expect(page.hasMore).toBe(true);
    expect(page.nextCursor).toBe('2');
    expect(page.items).toHaveLength(2);
  });

  it('returns null nextCursor when rows fit within limit', () => {
    const page = buildCursorPage([{ id: '1' }], 2);
    expect(page.hasMore).toBe(false);
    expect(page.nextCursor).toBeNull();
  });
});
