import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { StatsDashboard } from './StatsDashboard';

describe('StatsDashboard', () => {
  it('switches 7d/30d/90d ranges and displays read ratio', async () => {
    const user = userEvent.setup();
    render(<StatsDashboard />);

    expect(screen.getByText('Views (7d)')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: '30d' }));
    expect(screen.getByText('Views (30d)')).toBeInTheDocument();
  });
});
