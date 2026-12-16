import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { TopicHeaderBanner } from './TopicHeaderBanner';

describe('TopicHeaderBanner', () => {
  it('toggles topic follow button', async () => {
    const user = userEvent.setup();
    render(<TopicHeaderBanner topicName="Software Engineering" />);

    expect(screen.getByText('Software Engineering')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Follow topic' }));
    expect(screen.getByRole('button', { name: 'Following' })).toBeInTheDocument();
  });
});
