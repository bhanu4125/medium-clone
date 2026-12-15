import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ImageBlockPreview } from './ImageBlockPreview';

describe('ImageBlockPreview', () => {
  it('renders image with caption', () => {
    render(
      <ImageBlockPreview
        src="https://images.unsplash.com/photo-1.jpg"
        caption="Dark mode editorial desk"
        layout="wide"
      />,
    );

    expect(screen.getByRole('img', { name: 'Dark mode editorial desk' })).toBeInTheDocument();
    expect(screen.getByText('Dark mode editorial desk')).toBeInTheDocument();
  });
});
