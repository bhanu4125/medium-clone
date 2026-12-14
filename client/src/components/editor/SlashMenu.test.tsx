import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { SlashMenu } from './SlashMenu';

describe('SlashMenu', () => {
  it('inserts code block and divider when clicked', async () => {
    const user = userEvent.setup();
    const onInsert = vi.fn();

    render(<SlashMenu onInsertBlock={onInsert} />);

    await user.click(screen.getByRole('menuitem', { name: 'Code block' }));
    expect(onInsert).toHaveBeenCalledWith('code');

    await user.click(screen.getByRole('menuitem', { name: 'Section divider' }));
    expect(onInsert).toHaveBeenCalledWith('divider');
  });
});

