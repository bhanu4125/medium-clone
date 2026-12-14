import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { GlobalShell } from './GlobalShell';

vi.mock('next/navigation', () => ({
  useRouter: () => ({ push: vi.fn() }),
  usePathname: () => '/',
}));

vi.mock('@/stores/useAuthStore', () => ({
  useAuthStore: (selector: (s: { user: null; fetchMe: () => Promise<void>; isLoading: boolean; error: null; login: () => Promise<void>; register: () => Promise<void>; logout: () => Promise<void>; clearError: () => void }) => unknown) =>
    selector({
      user: null,
      fetchMe: vi.fn().mockResolvedValue(undefined),
      isLoading: false,
      error: null,
      login: vi.fn(),
      register: vi.fn(),
      logout: vi.fn(),
      clearError: vi.fn(),
    }),
}));

describe('GlobalShell', () => {
  it('renders banner, navbar, sidebar, and main content children', () => {
    render(
      <GlobalShell>
        <div>Feed Content</div>
      </GlobalShell>,
    );

    expect(screen.getByText('Feed Content')).toBeInTheDocument();
    expect(screen.getByRole('region', { name: 'Welcome membership offer' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Medium home' })).toBeInTheDocument();
  });
});

