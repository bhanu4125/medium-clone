import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { ReaderFontSizeToggle } from './ReaderFontSizeToggle';

describe('ReaderFontSizeToggle', () => {
  it('switches between S, M, and L font sizes', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();

    render(<ReaderFontSizeToggle value="md" onChange={onChange} />);
    await user.click(screen.getByRole('button', { name: 'lg' }));
    expect(onChange).toHaveBeenCalledWith('lg');
  });
});
