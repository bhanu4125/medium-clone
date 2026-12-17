import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ReadMoreLink } from './ReadMoreLink';

describe('ReadMoreLink', () => {
  it('links to canonical article route', () => {
    render(<ReadMoreLink slug="dark-ui" />);
    expect(screen.getByRole('link', { name: 'Read full story →' })).toHaveAttribute(
      'href',
      '/p/dark-ui',
    );
  });
});
