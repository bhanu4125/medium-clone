import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { MetricSummaryCard } from './MetricSummaryCard';

describe('MetricSummaryCard', () => {
  it('renders KPI label and formatted value', () => {
    render(<MetricSummaryCard label="Read Ratio" value="62.5%" highlight />);
    expect(screen.getByText('Read Ratio')).toBeInTheDocument();
    expect(screen.getByText('62.5%')).toBeInTheDocument();
  });
});
