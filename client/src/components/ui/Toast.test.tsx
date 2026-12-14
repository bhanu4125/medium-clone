import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import { useToastStore } from '@/stores/useToastStore';
import { ToastContainer } from './Toast';

describe('ToastContainer', () => {
  beforeEach(() => {
    useToastStore.setState({ toasts: [] });
  });

  it('displays pushed toast and dismisses on button click', async () => {
    const user = userEvent.setup();
    useToastStore.getState().pushToast('Saved to Reading List', 'success');

    render(<ToastContainer />);
    expect(screen.getByText('Saved to Reading List')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Dismiss notification' }));
    await waitFor(() => {
      expect(screen.queryByText('Saved to Reading List')).not.toBeInTheDocument();
    });
  });
});

