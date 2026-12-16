import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import { useThemeStore } from '@/stores/useThemeStore';
import { ThemeToggleButton } from './ThemeToggleButton';

describe('ThemeToggleButton', () => {
  beforeEach(() => {
    useThemeStore.setState({ theme: 'dark' });
  });

  it('toggles between dark and light themes', async () => {
    const user = userEvent.setup();
    render(<ThemeToggleButton />);

    await user.click(screen.getByRole('button', { name: 'Switch to light mode' }));
    expect(useThemeStore.getState().theme).toBe('light');
  });
});
