import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { AuthorFollowCard } from './AuthorFollowCard';

describe('AuthorFollowCard', () => {
  it('renders author bio and toggles follow button', async () => {
    const user = userEvent.setup();
    render(
      <AuthorFollowCard
        name="Elena Rostova"
        username="elenarostova"
        bio="Staff systems engineer"
        followerCount={520}
      />,
    );

    expect(screen.getByText('Written by Elena Rostova')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Follow' }));
    expect(screen.getByRole('button', { name: 'Following' })).toBeInTheDocument();
  });
});
