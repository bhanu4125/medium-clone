import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { SkipToContentLink } from './SkipToContentLink';

describe('SkipToContentLink', () => {
  it('renders accessible skip-to-content anchor', () => {
    render(<SkipToContentLink />);
    expect(screen.getByRole('link', { name: 'Skip to content' })).toHaveAttribute(
      'href',
      '#main-content',
    );
  });
});
