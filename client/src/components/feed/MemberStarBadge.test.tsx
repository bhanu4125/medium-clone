import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { MemberStarBadge } from './MemberStarBadge';

describe('MemberStarBadge', () => {
  it('renders accessible golden member star', () => {
    render(<MemberStarBadge />);
    expect(screen.getByLabelText('Member-only story')).toBeInTheDocument();
  });
});
