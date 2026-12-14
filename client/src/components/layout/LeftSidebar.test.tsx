import { render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { useShellStore } from '@/stores/useShellStore';
import { LeftSidebar } from './LeftSidebar';

vi.mock('next/navigation', () => ({
  usePathname: () => '/',
}));

describe('LeftSidebar', () => {
  beforeEach(() => {
    useShellStore.setState({ isSidebarOpen: true });
  });

  it('renders navigation links and Following list when open', () => {
    render(<LeftSidebar />);
    expect(screen.getByRole('link', { name: 'Home' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Library' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Stories' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Stats' })).toBeInTheDocument();
    expect(screen.getByText('The Craft of Software')).toBeInTheDocument();
  });

  it('hides sidebar when isSidebarOpen is false', () => {
    useShellStore.setState({ isSidebarOpen: false });
    render(<LeftSidebar />);
    expect(screen.queryByRole('link', { name: 'Home' })).not.toBeInTheDocument();
  });
});

