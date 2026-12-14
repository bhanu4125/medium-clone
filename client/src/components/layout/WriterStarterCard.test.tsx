import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { WriterStarterCard } from './WriterStarterCard';

describe('WriterStarterCard', () => {
  it('renders starter headline and writing links', () => {
    render(<WriterStarterCard />);
    expect(screen.getByText('Just start writing')).toBeInTheDocument();
    expect(
      screen.getByText('Write, grow, and reach readers on Medium'),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Or just start writing!/ })).toHaveAttribute(
      'href',
      '/new-story',
    );
  });
});

