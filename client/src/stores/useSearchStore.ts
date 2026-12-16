import { create } from 'zustand';

interface SearchState {
  recentQueries: string[];
  addRecentQuery: (query: string) => void;
  clearRecentQueries: () => void;
}

export const useSearchStore = create<SearchState>((set) => ({
  recentQueries: [],
  addRecentQuery: (query) => {
    const clean = query.trim();
    if (!clean) return;
    set((state) => ({
      recentQueries: [clean, ...state.recentQueries.filter((q) => q !== clean)].slice(0, 5),
    }));
  },
  clearRecentQueries: () => set({ recentQueries: [] }),
}));
