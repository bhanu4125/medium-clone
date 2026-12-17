import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { IconButton } from './IconButton';

describe('IconButton', () => {
  it('renders accessible label and handles clicks', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();

    render(
      <IconButton label="Bookmark" onClick={onClick}>
        <span>★</span>
      </IconButton>,
    );
    await user.click(screen.getByRole('button', { name: 'Bookmark' }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });
});
