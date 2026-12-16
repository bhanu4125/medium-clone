import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { Tooltip } from './Tooltip';

describe('Tooltip', () => {
  it('shows tooltip content on hover', async () => {
    const user = userEvent.setup();
    render(
      <Tooltip content="Clap up to 50 times">
        <button type="button">Clap</button>
      </Tooltip>,
    );

    await user.hover(screen.getByRole('button', { name: 'Clap' }));
    expect(screen.getByRole('tooltip')).toHaveTextContent('Clap up to 50 times');
  });
});
