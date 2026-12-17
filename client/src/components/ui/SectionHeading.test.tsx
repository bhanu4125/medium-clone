import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { SectionHeading } from './SectionHeading';

describe('SectionHeading', () => {
  it('renders serif title and optional subtitle', () => {
    render(<SectionHeading title="Staff Picks" subtitle="Curated by Medium editors" />);
    expect(screen.getByRole('heading', { name: 'Staff Picks' })).toBeInTheDocument();
    expect(screen.getByText('Curated by Medium editors')).toBeInTheDocument();
  });
});
