import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ProfileStatsRow } from './ProfileStatsRow';

describe('ProfileStatsRow', () => {
  it('formats follower, following, and story counts', () => {
    render(<ProfileStatsRow followers={1500} following={42} stories={12} />);
    expect(screen.getByText('1.5K')).toBeInTheDocument();
    expect(screen.getByText('42')).toBeInTheDocument();
    expect(screen.getByText('12')).toBeInTheDocument();
  });
});
