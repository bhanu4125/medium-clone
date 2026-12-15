import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { useToastStore } from '@/stores/useToastStore';
import { ShareArticleMenu } from './ShareArticleMenu';

describe('ShareArticleMenu', () => {
  it('opens share menu and copies link', async () => {
    const user = userEvent.setup();
    useToastStore.setState({ toasts: [] });

    render(<ShareArticleMenu slug="dark-ui" title="Dark Editorial UI" />);
    await user.click(screen.getByRole('button', { name: 'Share article' }));
    await user.click(screen.getByRole('menuitem', { name: 'Copy link' }));

    expect(useToastStore.getState().toasts[0]?.message).toBe('Link copied to clipboard!');
  });
});
