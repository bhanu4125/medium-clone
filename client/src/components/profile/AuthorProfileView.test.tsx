import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { AuthorProfileView } from './AuthorProfileView';

describe('AuthorProfileView', () => {
  it('renders pinned story and switches profile tabs', async () => {
    const user = userEvent.setup();
    render(<AuthorProfileView username="@elenarostova" />);

    expect(screen.getByText('Pinned story')).toBeInTheDocument();
    await user.click(screen.getByRole('tab', { name: 'About' }));
    expect(screen.getByText(/distributed architecture/)).toBeInTheDocument();
  });
});
