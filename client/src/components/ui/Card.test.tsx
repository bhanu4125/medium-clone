import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Card } from './Card';

describe('Card', () => {
  it('renders elevated editorial card container', () => {
    render(<Card>Editorial Content</Card>);
    expect(screen.getByText('Editorial Content')).toBeInTheDocument();
  });
});
