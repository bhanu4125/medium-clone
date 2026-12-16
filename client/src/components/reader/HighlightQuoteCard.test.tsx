import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { HighlightQuoteCard } from './HighlightQuoteCard';

describe('HighlightQuoteCard', () => {
  it('renders highlighted quote and optional margin note', () => {
    render(<HighlightQuoteCard quote="Clarity beats cleverness." note="Core rule" />);
    expect(screen.getByText(/Clarity beats cleverness/)).toBeInTheDocument();
    expect(screen.getByText('Core rule')).toBeInTheDocument();
  });
});
