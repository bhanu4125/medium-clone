import { describe, expect, it } from 'vitest';
import { chunkArray } from './arrayChunk.js';

describe('chunkArray', () => {
  it('splits array into fixed-size chunks', () => {
    expect(chunkArray([1, 2, 3, 4, 5], 2)).toEqual([[1, 2], [3, 4], [5]]);
    expect(chunkArray([], 3)).toEqual([]);
  });
});
