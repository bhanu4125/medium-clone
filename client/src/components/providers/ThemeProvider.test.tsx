import { render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { useThemeStore } from '@/stores/useThemeStore';
import { ThemeProvider } from './ThemeProvider';

describe('ThemeProvider', () => {
  beforeEach(() => {
    useThemeStore.setState({ theme: 'dark' });
  });

  it('syncs data-theme attribute and dark class on documentElement', () => {
    render(
      <ThemeProvider>
        <div>Editorial Canvas</div>
      </ThemeProvider>,
    );

    expect(screen.getByText('Editorial Canvas')).toBeInTheDocument();
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
    expect(document.documentElement.classList.contains('dark')).toBe(true);
  });
});

