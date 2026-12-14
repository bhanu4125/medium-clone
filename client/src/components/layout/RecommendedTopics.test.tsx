import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { useFeedStore } from '@/stores/useFeedStore';
import { RecommendedTopics } from './RecommendedTopics';

describe('RecommendedTopics', () => {
  it('selects topic in feed store when clicked', async () => {
    const user = userEvent.setup();
    const setTopicSpy = vi.fn();
    useFeedStore.setState({ setTopic: setTopicSpy });

    render(<RecommendedTopics />);
    await user.click(screen.getByRole('button', { name: 'TypeScript' }));
    expect(setTopicSpy).toHaveBeenCalledWith('typescript');
  });
});

