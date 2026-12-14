import { create } from 'zustand';
import { apiRequest } from '@/lib/api';
import type { UserProfile } from '@/types/domain';

interface RegisterPayload {
  email: string;
  username: string;
  name: string;
  password: string;
}

interface LoginPayload {
  email: string;
  password: string;
}

interface AuthState {
  user: UserProfile | null;
  isLoading: boolean;
  error: string | null;
  fetchMe: () => Promise<void>;
  login: (payload: LoginPayload) => Promise<void>;
  register: (payload: RegisterPayload) => Promise<void>;
  logout: () => Promise<void>;
  setUser: (user: UserProfile | null) => void;
  clearError: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isLoading: false,
  error: null,

  fetchMe: async () => {
    set({ isLoading: true, error: null });
    try {
      const data = await apiRequest<{ user: UserProfile }>('/auth/me');
      set({ user: data.user, isLoading: false });
    } catch {
      set({ user: null, isLoading: false });
    }
  },

  login: async (payload) => {
    set({ isLoading: true, error: null });
    try {
      const data = await apiRequest<{ user: UserProfile }>('/auth/login', {
        method: 'POST',
        body: JSON.stringify(payload),
      });
      set({ user: data.user, isLoading: false });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unable to sign in';
      set({ error: message, isLoading: false });
      throw error;
    }
  },

  register: async (payload) => {
    set({ isLoading: true, error: null });
    try {
      const data = await apiRequest<{ user: UserProfile }>('/auth/register', {
        method: 'POST',
        body: JSON.stringify(payload),
      });
      set({ user: data.user, isLoading: false });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unable to create account';
      set({ error: message, isLoading: false });
      throw error;
    }
  },

  logout: async () => {
    await apiRequest('/auth/logout', { method: 'POST' });
    set({ user: null, error: null });
  },

  setUser: (user) => set({ user }),
  clearError: () => set({ error: null }),
}));

