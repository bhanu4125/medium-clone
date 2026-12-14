import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import MyStoriesPage from './page';

describe('MyStoriesPage', () => {
  it('renders StoriesManager heading', () => {
    render(<MyStoriesPage />);
    expect(screen.getByText('Your stories')).toBeInTheDocument();
  });
});
