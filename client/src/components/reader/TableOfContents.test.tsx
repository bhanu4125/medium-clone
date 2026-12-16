import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { TableOfContents } from './TableOfContents';

describe('TableOfContents', () => {
  it('renders anchor links for story headings', () => {
    render(
      <TableOfContents
        headings={[
          { id: 'intro', text: 'Introduction' },
          { id: 'architecture', text: 'System Architecture' },
        ]}
      />,
    );

    expect(screen.getByRole('link', { name: 'Introduction' })).toHaveAttribute('href', '#intro');
    expect(screen.getByRole('link', { name: 'System Architecture' })).toHaveAttribute(
      'href',
      '#architecture',
    );
  });
});
