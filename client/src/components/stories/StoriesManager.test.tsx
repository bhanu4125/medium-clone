import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { StoriesManager } from './StoriesManager';

describe('StoriesManager', () => {
  it('switches between Drafts and Published tabs and deletes a story', async () => {
    const user = userEvent.setup();
    render(<StoriesManager />);

    expect(
      screen.getByText('Scaling Strict TypeScript Monorepos to 25,000 LOC'),
    ).toBeInTheDocument();

    await user.click(screen.getByRole('tab', { name: 'Published' }));
    expect(
      screen.getByText('Designing Dark Editorial Interfaces That Breathe'),
    ).toBeInTheDocument();

    await user.click(
      screen.getByRole('button', {
        name: 'Delete Designing Dark Editorial Interfaces That Breathe',
      }),
    );
    await user.click(screen.getByRole('button', { name: 'Delete' }));

    expect(
      screen.queryByText('Designing Dark Editorial Interfaces That Breathe'),
    ).not.toBeInTheDocument();
  });
});
