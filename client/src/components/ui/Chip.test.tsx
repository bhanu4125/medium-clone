import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Chip } from './Chip';

describe('Chip', () => {
  it('renders label and triggers onRemove when remove button clicked', async () => {
    const user = userEvent.setup();
    const onRemove = vi.fn();

    render(<Chip label="Design Systems" onRemove={onRemove} />);
    await user.click(screen.getByRole('button', { name: 'Remove Design Systems' }));
    expect(onRemove).toHaveBeenCalledTimes(1);
  });
});
