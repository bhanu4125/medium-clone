import { renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { apiRequest } from '@/lib/api';
import { useAuthStore } from '@/stores/useAuthStore';
import { useEditorStore } from '@/stores/useEditorStore';
import { useAutoSave } from './useAutoSave';

vi.mock('@/lib/api', () => ({
  apiRequest: vi.fn().mockResolvedValue({ article: { id: 'art-draft-1' } }),
}));

describe('useAutoSave', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    useEditorStore.getState().resetEditor();
    useAuthStore.setState({
      user: {
        id: 'u1',
        email: 'elena@medium.local',
        username: 'elenarostova',
        name: 'Elena',
        bio: null,
        avatarUrl: null,
        isVerified: true,
        membershipTier: 'MEMBER',
      },
    });
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.clearAllMocks();
  });

  it('creates draft after debounce delay when title is entered', async () => {
    useEditorStore.getState().setTitle('New Architecture Essay');
    renderHook(() => useAutoSave(500));

    await vi.advanceTimersByTimeAsync(550);
    expect(apiRequest).toHaveBeenCalledWith(
      '/articles',
      expect.objectContaining({ method: 'POST' }),
    );
  });
});

