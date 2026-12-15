import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ReadingTimeBadge } from './ReadingTimeBadge';

describe('ReadingTimeBadge', () => {
  it('formats reading time with minimum 1 minute', () => {
    render(<ReadingTimeBadge minutes={0} />);
    expect(screen.getByText('1 min read')).toBeInTheDocument();
  });
});
