import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import MyStatsPage from './page';

describe('MyStatsPage', () => {
  it('renders StatsDashboard heading', () => {
    render(<MyStatsPage />);
    expect(screen.getByText('Stats')).toBeInTheDocument();
  });
});
