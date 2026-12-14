import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { NotificationBell } from './NotificationBell';

describe('NotificationBell', () => {
  it('opens notifications popover and marks all notifications read', async () => {
    const user = userEvent.setup();
    render(<NotificationBell />);

    expect(screen.getByLabelText('1 unread notifications')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Notifications' }));
    expect(screen.getByRole('dialog', { name: 'Notifications panel' })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Mark all read' }));
    expect(screen.queryByLabelText('1 unread notifications')).not.toBeInTheDocument();
  });
});

