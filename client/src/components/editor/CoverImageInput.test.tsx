import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { CoverImageInput } from './CoverImageInput';

describe('CoverImageInput', () => {
  it('renders image preview when URL is provided', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(
      <CoverImageInput value="https://images.unsplash.com/photo-1.jpg" onChange={onChange} />,
    );

    expect(screen.getByRole('img', { name: 'Cover preview' })).toBeInTheDocument();
    await user.type(screen.getByLabelText('Cover image URL'), 'a');
    expect(onChange).toHaveBeenCalled();
  });
});
