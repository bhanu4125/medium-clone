import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { PublicationByline } from './PublicationByline';

describe('PublicationByline', () => {
  it('links both publication and author profile', () => {
    render(
      <PublicationByline
        publicationName="The Craft of Software"
        publicationSlug="the-craft-of-software"
        authorName="Elena Rostova"
        authorUsername="elenarostova"
      />,
    );

    expect(screen.getByRole('link', { name: 'The Craft of Software' })).toHaveAttribute(
      'href',
      '/pub/the-craft-of-software',
    );
    expect(screen.getByRole('link', { name: 'Elena Rostova' })).toHaveAttribute(
      'href',
      '/@elenarostova',
    );
  });
});
