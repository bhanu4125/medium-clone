import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { TagPill } from './TagPill';

describe('TagPill', () => {
  it('handles click and reflects active aria-pressed state', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();

    render(<TagPill label="TypeScript" active={true} onClick={onClick} />);
    const btn = screen.getByRole('button', { name: 'TypeScript' });
    expect(btn).toHaveAttribute('aria-pressed', 'true');

    await user.click(btn);
    expect(onClick).toHaveBeenCalledTimes(1);
  });
});
