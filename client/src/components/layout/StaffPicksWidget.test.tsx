import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { StaffPicksWidget } from './StaffPicksWidget';

vi.mock('@/lib/api', () => ({
  apiRequest: vi.fn().mockRejectedValue(new Error('offline')),
}));

describe('StaffPicksWidget', () => {
  it('renders Staff Picks heading and curated story titles', () => {
    render(<StaffPicksWidget />);
    expect(screen.getByText('Staff Picks')).toBeInTheDocument();
    expect(
      screen.getByText('What Should Programmers Do While the AI Writes Code?'),
    ).toBeInTheDocument();
  });
});

