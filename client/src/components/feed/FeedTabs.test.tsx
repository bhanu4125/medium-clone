import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { FeedTabs } from './FeedTabs';

describe('FeedTabs', () => {
  it('renders For you and Featured tabs and notifies onChange', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<FeedTabs activeTab="for-you" onChange={onChange} />);

    await user.click(screen.getByRole('tab', { name: 'Featured' }));
    expect(onChange).toHaveBeenCalledWith('featured');
  });
});

