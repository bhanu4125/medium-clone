import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import NewStoryPage from './page';

vi.mock('next/navigation', () => ({
  useRouter: () => ({ push: vi.fn() }),
}));

describe('NewStoryPage', () => {
  it('renders distraction-free BlockEditor canvas', () => {
    render(<NewStoryPage />);
    expect(screen.getByLabelText('Story title')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Publish' })).toBeInTheDocument();
  });
});

