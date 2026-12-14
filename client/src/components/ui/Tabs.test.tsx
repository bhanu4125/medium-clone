import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Tabs } from './Tabs';

describe('Tabs', () => {
  it('renders tabs and calls onChange with selected tab id', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();

    render(
      <Tabs
        tabs={[
          { id: 'for-you', label: 'For you' },
          { id: 'featured', label: 'Featured' },
        ]}
        activeTab="for-you"
        onChange={onChange}
      />,
    );

    expect(screen.getByRole('tab', { name: 'For you' })).toHaveAttribute('aria-selected', 'true');
    await user.click(screen.getByRole('tab', { name: 'Featured' }));
    expect(onChange).toHaveBeenCalledWith('featured');
  });
});

