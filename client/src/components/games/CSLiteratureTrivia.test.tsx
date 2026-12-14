import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { CSLiteratureTrivia } from './CSLiteratureTrivia';

describe('CSLiteratureTrivia', () => {
  it('renders trivia prompt and updates score on correct answer', async () => {
    const user = userEvent.setup();
    render(<CSLiteratureTrivia onComplete={vi.fn()} />);

    expect(screen.getByText(/literate programming/)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Donald Knuth' }));
    expect(screen.getByText('Score: 150')).toBeInTheDocument();
  });
});

