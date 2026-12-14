import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Avatar } from './Avatar';

describe('Avatar', () => {
  it('renders image when src is provided', () => {
    render(<Avatar src="https://images.unsplash.com/photo-1.jpg" name="Elena Rostova" />);
    const img = screen.getByRole('img', { name: 'Elena Rostova' });
    expect(img).toHaveAttribute('src', 'https://images.unsplash.com/photo-1.jpg');
  });

  it('renders initials fallback when src is null', () => {
    render(<Avatar src={null} name="Marcus Vance" size="lg" />);
    expect(screen.getByRole('img', { name: 'Marcus Vance' })).toHaveTextContent('MV');
  });
});

