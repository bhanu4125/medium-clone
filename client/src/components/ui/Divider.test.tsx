import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Divider } from './Divider';

describe('Divider', () => {
  it('renders hairline hr and editorial dot separator', () => {
    const { rerender } = render(<Divider />);
    expect(screen.getByRole('separator')).toBeInTheDocument();

    rerender(<Divider editorial />);
    expect(screen.getByText('· · ·')).toBeInTheDocument();
  });
});
