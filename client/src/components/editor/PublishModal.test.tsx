import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { PublishModal } from './PublishModal';

const pushMock = vi.fn();
vi.mock('next/navigation', () => ({
  useRouter: () => ({ push: pushMock }),
}));

describe('PublishModal', () => {
  it('adds up to 5 topic tags and triggers publish', async () => {
    const user = userEvent.setup();
    render(<PublishModal isOpen={true} onClose={vi.fn()} />);

    await user.type(screen.getByPlaceholderText('Add a topic...'), 'TypeScript');
    await user.click(screen.getByRole('button', { name: 'Add' }));
    expect(screen.getByText('TypeScript')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Publish now' }));
    expect(pushMock).toHaveBeenCalledWith('/');
  });
});

