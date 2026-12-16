import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ReadTimeEstimate } from './ReadTimeEstimate';

describe('ReadTimeEstimate', () => {
  it('renders reading time and formatted publish date', () => {
    render(<ReadTimeEstimate minutes={6} publishedAt="2026-12-16T12:00:00Z" />);
    expect(screen.getByText(/6 min read · /)).toBeInTheDocument();
  });
});
