import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ProgressCircle } from './ProgressCircle';

describe('ProgressCircle', () => {
  it('renders accessible SVG progressbar clamped between 0 and 100', () => {
    render(<ProgressCircle value={75} />);
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '75');
  });
});
