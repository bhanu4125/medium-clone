import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Button } from './Button';

describe('Button', () => {
  it('renders children and triggers onClick', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();

    render(
      <Button variant="gold" onClick={onClick}>
        Upgrade now
      </Button>,
    );

    const btn = screen.getByRole('button', { name: 'Upgrade now' });
    await user.click(btn);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('disables button when isLoading is true', () => {
    render(<Button isLoading>Publishing</Button>);
    expect(screen.getByRole('button', { name: 'Publishing' })).toBeDisabled();
  });
});

