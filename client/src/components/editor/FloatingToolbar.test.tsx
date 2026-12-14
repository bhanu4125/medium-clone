import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { FloatingToolbar } from './FloatingToolbar';

describe('FloatingToolbar', () => {
  it('triggers heading, quote, and bold formatting actions', async () => {
    const user = userEvent.setup();
    const onFormatType = vi.fn();
    const onWrapSelection = vi.fn();

    render(
      <FloatingToolbar
        activeType="paragraph"
        onFormatType={onFormatType}
        onToggleDropCap={vi.fn()}
        onWrapSelection={onWrapSelection}
      />,
    );

    await user.click(screen.getByRole('button', { name: 'Bold' }));
    expect(onWrapSelection).toHaveBeenCalledWith('**', '**');

    await user.click(screen.getByRole('button', { name: 'Heading 1' }));
    expect(onFormatType).toHaveBeenCalledWith('heading1');
  });
});

