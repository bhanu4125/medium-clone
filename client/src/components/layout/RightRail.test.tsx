import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { RightRail } from './RightRail';

describe('RightRail', () => {
  it('renders starter card, staff picks, topics, who to follow, and footer links', () => {
    render(<RightRail />);
    expect(screen.getByText('Staff Picks')).toBeInTheDocument();
    expect(screen.getByText('Recommended topics')).toBeInTheDocument();
    expect(screen.getByText('Who to follow')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Text to speech' })).toBeInTheDocument();
  });
});

