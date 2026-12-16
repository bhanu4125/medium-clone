import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Switch } from './Switch';

describe('Switch', () => {
  it('toggles switch state via accessible role', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();

    render(<Switch checked={false} onChange={onChange} label="Analytics cookies" />);
    const sw = screen.getByRole('switch', { name: 'Analytics cookies' });
    expect(sw).toHaveAttribute('aria-checked', 'false');

    await user.click(sw);
    expect(onChange).toHaveBeenCalledWith(true);
  });
});
