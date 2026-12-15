import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { VerifiedBadge } from './VerifiedBadge';

describe('VerifiedBadge', () => {
  it('renders accessible verified author icon', () => {
    render(<VerifiedBadge />);
    expect(screen.getByLabelText('Verified author')).toBeInTheDocument();
  });
});
