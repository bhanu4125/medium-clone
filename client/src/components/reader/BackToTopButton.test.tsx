import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { BackToTopButton } from './BackToTopButton';

describe('BackToTopButton', () => {
  it('scrolls window smoothly to top on click', async () => {
    const user = userEvent.setup();
    const scrollSpy = vi.fn();
    vi.stubGlobal('scrollTo', scrollSpy);

    render(<BackToTopButton />);
    await user.click(screen.getByRole('button', { name: 'Back to top' }));
    expect(scrollSpy).toHaveBeenCalledWith({ top: 0, behavior: 'smooth' });
    vi.unstubAllGlobals();
  });
});
