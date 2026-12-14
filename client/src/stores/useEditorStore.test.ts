import { beforeEach, describe, expect, it } from 'vitest';
import { useEditorStore } from './useEditorStore';

describe('useEditorStore', () => {
  beforeEach(() => {
    useEditorStore.getState().resetEditor();
  });

  it('inserts new blocks and merges on backspace', () => {
    const firstId = useEditorStore.getState().blocks[0]!.id;
    useEditorStore.getState().updateBlock(firstId, { content: 'First' });

    const secondId = useEditorStore.getState().insertBlockAfter(firstId, 'paragraph');
    useEditorStore.getState().updateBlock(secondId, { content: ' Second' });
    expect(useEditorStore.getState().blocks).toHaveLength(2);

    useEditorStore.getState().removeAndMergeBlock(secondId);
    expect(useEditorStore.getState().blocks).toHaveLength(1);
    expect(useEditorStore.getState().blocks[0]?.content).toBe('First Second');
  });
});

