import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { VisuallyHidden } from './VisuallyHidden';

describe('VisuallyHidden', () => {
  it('renders screen-reader-only text', () => {
    render(<VisuallyHidden>Screen reader label</VisuallyHidden>);
    expect(screen.getByText('Screen reader label')).toHaveClass('sr-only');
  });
});
