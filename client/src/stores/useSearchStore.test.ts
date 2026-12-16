import { beforeEach, describe, expect, it } from 'vitest';
import { useSearchStore } from './useSearchStore';

describe('useSearchStore', () => {
  beforeEach(() => {
    useSearchStore.setState({ recentQueries: [] });
  });

  it('deduplicates and caps recent queries at 5', () => {
    const store = useSearchStore.getState();
    ['a', 'b', 'c', 'd', 'e', 'f', 'a'].forEach((q) => store.addRecentQuery(q));
    expect(useSearchStore.getState().recentQueries).toEqual(['a', 'f', 'e', 'd', 'c']);
  });
});
