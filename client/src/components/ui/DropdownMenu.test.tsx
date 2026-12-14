import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { DropdownMenu } from './DropdownMenu';

describe('DropdownMenu', () => {
  it('opens menu on trigger click and executes selected item', async () => {
    const user = userEvent.setup();
    const onCopy = vi.fn();

    render(
      <DropdownMenu
        trigger={<button type="button">More options</button>}
        items={[{ id: 'copy', label: 'Copy link', onSelect: onCopy }]}
      />,
    );

    await user.click(screen.getByRole('button', { name: 'More options' }));
    const menuItem = screen.getByRole('menuitem', { name: 'Copy link' });
    await user.click(menuItem);

    expect(onCopy).toHaveBeenCalledTimes(1);
    await waitFor(() => {
      expect(screen.queryByRole('menu')).not.toBeInTheDocument();
    });
  });
});

