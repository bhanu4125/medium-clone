import { useRef } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { useClickOutside } from './useClickOutside';

function Harness({ onOutside }: { onOutside: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  useClickOutside(ref, onOutside);
  return (
    <div>
      <div ref={ref}>Inside</div>
      <button type="button">Outside</button>
    </div>
  );
}

describe('useClickOutside', () => {
  it('calls handler when clicking outside ref element', async () => {
    const user = userEvent.setup();
    const onOutside = vi.fn();
    render(<Harness onOutside={onOutside} />);

    await user.click(screen.getByText('Inside'));
    expect(onOutside).not.toHaveBeenCalled();

    await user.click(screen.getByRole('button', { name: 'Outside' }));
    expect(onOutside).toHaveBeenCalledTimes(1);
  });
});
