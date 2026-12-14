import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { StatsChart } from './StatsChart';

describe('StatsChart', () => {
  it('renders SVG bars for daily views and reads', () => {
    render(
      <StatsChart
        data={[
          { date: '2026-12-10', views: 120, reads: 75 },
          { date: '2026-12-11', views: 200, reads: 140 },
        ]}
      />,
    );

    expect(screen.getByRole('img', { name: 'Views and reads chart' })).toBeInTheDocument();
    expect(screen.getByText('12-10')).toBeInTheDocument();
    expect(screen.getByText('12-11')).toBeInTheDocument();
  });
});
