import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { TopicChipList } from './TopicChipList';

describe('TopicChipList', () => {
  it('renders topic chips and notifies onSelect', async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();

    render(<TopicChipList topics={[{ id: '1', name: 'AI' }]} onSelect={onSelect} />);
    await user.click(screen.getByRole('button', { name: 'AI' }));
    expect(onSelect).toHaveBeenCalledWith('AI');
  });
});
