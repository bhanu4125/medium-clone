import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ReadingHistoryItem } from './ReadingHistoryItem';

describe('ReadingHistoryItem', () => {
  it('renders story title, author, and link', () => {
    render(
      <ReadingHistoryItem
        title="Dark Editorial UIs"
        slug="dark-editorial-uis"
        authorName="Marcus Vance"
        readAt={new Date().toISOString()}
      />,
    );
    expect(screen.getByRole('link', { name: 'Dark Editorial UIs' })).toHaveAttribute(
      'href',
      '/p/dark-editorial-uis',
    );
  });
});
