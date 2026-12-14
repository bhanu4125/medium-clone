import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Badge } from './Badge';

describe('Badge', () => {
  it('renders badge label with variant styling', () => {
    render(<Badge variant="gold">Member only</Badge>);
    const badge = screen.getByText('Member only');
    expect(badge).toBeInTheDocument();
    expect(badge.className).toContain('#FFC017');
  });
});

