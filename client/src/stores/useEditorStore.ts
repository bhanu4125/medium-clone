import { create } from 'zustand';
import type { BlockType, EditorBlock } from '@/types/editor';

export type SaveStatus = 'idle' | 'saving' | 'saved' | 'error';

function makeBlock(type: BlockType = 'paragraph', content = ''): EditorBlock {
  return {
    id: `blk-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    type,
    content,
  };
}

interface EditorState {
  articleId: string | null;
  title: string;
  subtitle: string;
  blocks: EditorBlock[];
  activeBlockId: string | null;
  saveStatus: SaveStatus;
  setArticleId: (id: string | null) => void;
  setTitle: (title: string) => void;
  setSubtitle: (subtitle: string) => void;
  setActiveBlockId: (id: string | null) => void;
  setSaveStatus: (status: SaveStatus) => void;
  updateBlock: (id: string, patch: Partial<EditorBlock>) => void;
  insertBlockAfter: (afterId: string, type?: BlockType) => string;
  removeAndMergeBlock: (id: string) => void;
  resetEditor: () => void;
}

const INITIAL_BLOCK = makeBlock('paragraph', '');

export const useEditorStore = create<EditorState>((set) => ({
  articleId: null,
  title: '',
  subtitle: '',
  blocks: [INITIAL_BLOCK],
  activeBlockId: INITIAL_BLOCK.id,
  saveStatus: 'idle',

  setArticleId: (articleId) => set({ articleId }),
  setTitle: (title) => set({ title, saveStatus: 'saving' }),
  setSubtitle: (subtitle) => set({ subtitle, saveStatus: 'saving' }),
  setActiveBlockId: (activeBlockId) => set({ activeBlockId }),
  setSaveStatus: (saveStatus) => set({ saveStatus }),

  updateBlock: (id, patch) =>
    set((state) => ({
      saveStatus: 'saving',
      blocks: state.blocks.map((b) => (b.id === id ? { ...b, ...patch } : b)),
    })),

  insertBlockAfter: (afterId, type = 'paragraph') => {
    const newBlock = makeBlock(type, '');
    set((state) => {
      const idx = state.blocks.findIndex((b) => b.id === afterId);
      const nextBlocks = [...state.blocks];
      nextBlocks.splice(idx + 1, 0, newBlock);
      return {
        blocks: nextBlocks,
        activeBlockId: newBlock.id,
        saveStatus: 'saving',
      };
    });
    return newBlock.id;
  },

  removeAndMergeBlock: (id) =>
    set((state) => {
      if (state.blocks.length <= 1) return state;
      const idx = state.blocks.findIndex((b) => b.id === id);
      if (idx <= 0) return state;

      const current = state.blocks[idx]!;
      const prev = state.blocks[idx - 1]!;
      const merged: EditorBlock = {
        ...prev,
        content: `${prev.content}${current.content}`,
      };
      const nextBlocks = [...state.blocks];
      nextBlocks.splice(idx - 1, 2, merged);

      return {
        blocks: nextBlocks,
        activeBlockId: prev.id,
        saveStatus: 'saving',
      };
    }),

  resetEditor: () => {
    const fresh = makeBlock('paragraph', '');
    set({
      articleId: null,
      title: '',
      subtitle: '',
      blocks: [fresh],
      activeBlockId: fresh.id,
      saveStatus: 'idle',
    });
  },
}));

