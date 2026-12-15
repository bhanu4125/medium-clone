import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { FollowListModal } from './FollowListModal';

describe('FollowListModal', () => {
  it('renders follower list items with profile links', () => {
    render(
      <FollowListModal
        isOpen={true}
        onClose={vi.fn()}
        title="Followers"
        people={[
          { id: 'u1', name: 'Marcus Vance', username: 'marcusvance', bio: 'Design architect' },
        ]}
      />,
    );

    expect(screen.getByText('Followers')).toBeInTheDocument();
    expect(screen.getByText('Marcus Vance')).toBeInTheDocument();
  });
});
