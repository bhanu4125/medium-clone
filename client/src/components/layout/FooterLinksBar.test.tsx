import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { FooterLinksBar } from './FooterLinksBar';

describe('FooterLinksBar', () => {
  it('renders Medium footer navigation links', () => {
    render(<FooterLinksBar />);
    expect(screen.getByRole('link', { name: 'Help' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Terms' })).toBeInTheDocument();
  });
});
