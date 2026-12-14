import { beforeEach, describe, expect, it, vi } from 'vitest';
import { apiRequest } from '@/lib/api';
import { useAuthStore } from './useAuthStore';

vi.mock('@/lib/api', () => ({
  apiRequest: vi.fn(),
}));

const mockedApi = apiRequest as unknown as ReturnType<typeof vi.fn>;

describe('useAuthStore', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    useAuthStore.setState({ user: null, isLoading: false, error: null });
  });

  it('logs in user and stores profile', async () => {
    mockedApi.mockResolvedValue({
      user: {
        id: 'u1',
        email: 'demo@medium.local',
        username: 'demoreader',
        name: 'Alex Mercer',
        bio: null,
        avatarUrl: null,
        isVerified: false,
        membershipTier: 'FREE',
      },
    });

    await useAuthStore.getState().login({
      email: 'demo@medium.local',
      password: 'MediumDemo2026!',
    });

    expect(useAuthStore.getState().user?.username).toBe('demoreader');
    expect(useAuthStore.getState().isLoading).toBe(false);
  });

  it('clears user on logout', async () => {
    useAuthStore.setState({
      user: {
        id: 'u1',
        email: 'demo@medium.local',
        username: 'demoreader',
        name: 'Alex Mercer',
        bio: null,
        avatarUrl: null,
        isVerified: false,
        membershipTier: 'FREE',
      },
    });
    mockedApi.mockResolvedValue({ message: 'Signed out successfully' });

    await useAuthStore.getState().logout();
    expect(useAuthStore.getState().user).toBeNull();
  });
});

