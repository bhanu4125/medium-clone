import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { PublicationHub } from './PublicationHub';

describe('PublicationHub', () => {
  it('renders publication branding, toggles follow, and switches tabs', async () => {
    const user = userEvent.setup();
    render(<PublicationHub slug="the-craft-of-software" />);

    expect(screen.getByText('The Craft Of Software')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Follow' }));
    expect(screen.getByRole('button', { name: 'Following' })).toBeInTheDocument();

    await user.click(screen.getByRole('tab', { name: 'About' }));
    expect(screen.getByText(/architecture postmortems/)).toBeInTheDocument();
  });
});
