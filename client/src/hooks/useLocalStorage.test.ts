import { act, renderHook } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { useLocalStorage } from './useLocalStorage';

describe('useLocalStorage', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('persists and reads typed JSON values in localStorage', () => {
    const { result } = renderHook(() => useLocalStorage('test_key', 'dark'));
    expect(result.current[0]).toBe('dark');

    act(() => {
      result.current[1]('light');
    });

    expect(result.current[0]).toBe('light');
    expect(window.localStorage.getItem('test_key')).toBe('"light"');
  });
});
