import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { BioEditorModal } from './BioEditorModal';

describe('BioEditorModal', () => {
  it('saves updated name and bio', async () => {
    const user = userEvent.setup();
    const onSaved = vi.fn();

    render(
      <BioEditorModal
        isOpen={true}
        onClose={vi.fn()}
        initialName="Elena"
        initialBio="Systems engineer"
        onSaved={onSaved}
      />,
    );

    const bioInput = screen.getByDisplayValue('Systems engineer');
    await user.clear(bioInput);
    await user.type(bioInput, 'Staff architect');
    await user.click(screen.getByRole('button', { name: 'Save' }));

    expect(onSaved).toHaveBeenCalledWith('Elena', 'Staff architect');
  });
});
