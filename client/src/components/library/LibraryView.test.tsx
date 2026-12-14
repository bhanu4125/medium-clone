import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { LibraryView } from './LibraryView';

vi.mock('@/lib/api', () => ({
  apiRequest: vi.fn().mockResolvedValue({}),
}));

describe('LibraryView', () => {
  it('switches library tabs and creates a new reading list', async () => {
    const user = userEvent.setup();
    render(<LibraryView />);

    expect(screen.getByText('Reading list')).toBeInTheDocument();

    await user.click(screen.getByRole('tab', { name: 'Highlights' }));
    expect(screen.getByText(/Great editorial typography disappears/)).toBeInTheDocument();

    await user.click(screen.getByRole('tab', { name: 'Your lists' }));
    await user.click(screen.getByRole('button', { name: 'New list' }));
    await user.type(screen.getByPlaceholderText('e.g. Distributed Systems'), 'AI Papers');
    await user.click(screen.getByRole('button', { name: 'Create' }));

    expect(screen.getByText('AI Papers')).toBeInTheDocument();
  });
});

