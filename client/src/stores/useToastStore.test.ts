import { beforeEach, describe, expect, it } from 'vitest';
import { useToastStore } from './useToastStore';

describe('useToastStore', () => {
  beforeEach(() => {
    useToastStore.setState({ toasts: [] });
  });

  it('pushes and dismisses toast notifications', () => {
    useToastStore.getState().pushToast('Link copied to clipboard', 'success');
    const toasts = useToastStore.getState().toasts;
    expect(toasts).toHaveLength(1);
    expect(toasts[0]?.message).toBe('Link copied to clipboard');

    useToastStore.getState().dismissToast(toasts[0]!.id);
    expect(useToastStore.getState().toasts).toHaveLength(0);
  });
});

