import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { ResponsesDrawer } from './ResponsesDrawer';

describe('ResponsesDrawer', () => {
  it('renders threaded responses and submits a new response', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();

    render(
      <ResponsesDrawer
        isOpen={true}
        onClose={vi.fn()}
        responses={[
          {
            id: 'r1',
            body: 'Insightful architecture breakdown!',
            createdAt: new Date().toISOString(),
            totalClaps: 12,
            user: { id: 'u1', name: 'Elena', username: 'elena', avatarUrl: null },
            replies: [],
          },
        ]}
        onSubmitResponse={onSubmit}
      />,
    );

    expect(screen.getByText('Insightful architecture breakdown!')).toBeInTheDocument();
    await user.type(screen.getByPlaceholderText('What are your thoughts?'), 'Great read!');
    await user.click(screen.getByRole('button', { name: 'Respond' }));
    expect(onSubmit).toHaveBeenCalledWith('Great read!');
  });
});

