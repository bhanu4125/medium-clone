import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { TopicFilterPills } from './TopicFilterPills';

describe('TopicFilterPills', () => {
  it('renders topic pills and selects clicked topic', async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();

    render(<TopicFilterPills activeTopic="for-you" onSelectTopic={onSelect} />);

    await user.click(screen.getByRole('button', { name: 'Software Engineering' }));
    expect(onSelect).toHaveBeenCalledWith('software-engineering');
  });
});

