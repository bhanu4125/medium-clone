import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { useEditorStore } from '@/stores/useEditorStore';
import { BlockEditor } from './BlockEditor';

describe('BlockEditor', () => {
  beforeEach(() => {
    useEditorStore.getState().resetEditor();
  });

  it('updates title, creates new block on Enter, and opens publish modal', async () => {
    const user = userEvent.setup();
    const onOpenPublish = vi.fn();

    render(<BlockEditor onOpenPublish={onOpenPublish} />);

    await user.type(screen.getByLabelText('Story title'), 'Editorial Systems');
    const firstBlock = screen.getByLabelText('Story block');
    await user.type(firstBlock, 'First paragraph{Enter}');

    expect(screen.getAllByLabelText('Story block')).toHaveLength(2);

    await user.click(screen.getByRole('button', { name: 'Publish' }));
    expect(onOpenPublish).toHaveBeenCalledTimes(1);
  });
});
