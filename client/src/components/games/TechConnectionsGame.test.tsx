import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { TechConnectionsGame } from './TechConnectionsGame';

describe('TechConnectionsGame', () => {
  it('solves a 4-word category when matching words are submitted', async () => {
    const user = userEvent.setup();
    render(<TechConnectionsGame onComplete={vi.fn()} />);

    await user.click(screen.getByRole('button', { name: 'STRING' }));
    await user.click(screen.getByRole('button', { name: 'BOOLEAN' }));
    await user.click(screen.getByRole('button', { name: 'NUMBER' }));
    await user.click(screen.getByRole('button', { name: 'SYMBOL' }));
    await user.click(screen.getByRole('button', { name: 'Submit group' }));

    expect(screen.getByText('Solved: TypeScript Primitives!')).toBeInTheDocument();
  });
});

