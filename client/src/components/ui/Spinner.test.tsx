import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Spinner } from './Spinner';

describe('Spinner', () => {
  it('renders accessible loading status spinner', () => {
    render(<Spinner label="Saving draft" size="sm" />);
    expect(screen.getByRole('status', { name: 'Saving draft' })).toBeInTheDocument();
  });
});
