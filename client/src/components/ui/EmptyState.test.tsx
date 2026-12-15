import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { EmptyState } from './EmptyState';

describe('EmptyState', () => {
  it('renders editorial empty title and description', () => {
    render(<EmptyState title="No saved stories" description="Bookmark stories to read later." />);
    expect(screen.getByText('No saved stories')).toBeInTheDocument();
    expect(screen.getByText('Bookmark stories to read later.')).toBeInTheDocument();
  });
});
