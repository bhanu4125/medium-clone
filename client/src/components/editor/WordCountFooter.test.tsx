import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { WordCountFooter } from './WordCountFooter';

describe('WordCountFooter', () => {
  it('displays block count, word count, and read time', () => {
    render(<WordCountFooter wordCount={450} blockCount={5} />);
    expect(screen.getByText('5 blocks')).toBeInTheDocument();
    expect(screen.getByText('450 words · 2 min read')).toBeInTheDocument();
  });
});
