import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ReadingProgressBar } from './ReadingProgressBar';

describe('ReadingProgressBar', () => {
  it('renders reading progressbar with valid aria bounds', () => {
    render(<ReadingProgressBar />);
    const bar = screen.getByRole('progressbar', { name: 'Reading progress' });
    expect(bar).toHaveAttribute('aria-valuemin', '0');
    expect(bar).toHaveAttribute('aria-valuemax', '100');
  });
});

