import { renderHook } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { useKeyboardShortcut } from './useKeyboardShortcut';

describe('useKeyboardShortcut', () => {
  it('invokes handler when matching key combination is pressed', () => {
    const handler = vi.fn();
    renderHook(() => useKeyboardShortcut({ key: 'k', metaOrCtrl: true }, handler));

    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'k', ctrlKey: true }));
    expect(handler).toHaveBeenCalledTimes(1);
  });
});
