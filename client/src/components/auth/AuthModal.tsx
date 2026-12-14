'use client';

import { useState, type FormEvent } from 'react';
import { Button, Modal } from '@/components/ui';
import { useAuthStore } from '@/stores/useAuthStore';
import { useShellStore } from '@/stores/useShellStore';
import { useToastStore } from '@/stores/useToastStore';

export function AuthModal() {
  const mode = useShellStore((state) => state.authModalMode);
  const openAuthModal = useShellStore((state) => state.openAuthModal);
  const closeAuthModal = useShellStore((state) => state.closeAuthModal);

  const login = useAuthStore((state) => state.login);
  const register = useAuthStore((state) => state.register);
  const isLoading = useAuthStore((state) => state.isLoading);
  const error = useAuthStore((state) => state.error);
  const clearError = useAuthStore((state) => state.clearError);
  const pushToast = useToastStore((state) => state.pushToast);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [username, setUsername] = useState('');

  const isSignUp = mode === 'signup';

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    try {
      if (isSignUp) {
        await register({ email, password, name, username });
        pushToast('Welcome to Medium!', 'success');
      } else {
        await login({ email, password });
        pushToast('Signed in successfully', 'success');
      }
      closeAuthModal();
    } catch {
      // Error state is handled by useAuthStore
    }
  };

  const handleDemoLogin = async () => {
    try {
      await login({
        email: 'demo@medium.local',
        password: 'MediumDemo2026!',
      });
      pushToast('Signed in as Demo Reader', 'success');
      closeAuthModal();
    } catch {
      // Error state is handled by useAuthStore
    }
  };

  return (
    <Modal
      isOpen={mode !== null}
      onClose={() => {
        clearError();
        closeAuthModal();
      }}
      title={isSignUp ? 'Join Medium.' : 'Welcome back.'}
      description={
        isSignUp
          ? 'Create an account to personalize your feed, highlight stories, and publish.'
          : 'Sign in to access your reading lists, stories, and stats.'
      }
    >
      <form onSubmit={handleSubmit} className="space-y-3.5">
        {isSignUp ? (
          <>
            <div>
              <label className="mb-1 block text-xs text-[var(--text-secondary)]">Full name</label>
              <input
                type="text"
                required
                minLength={2}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Elena Rostova"
                className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-primary)] px-3 py-2 text-sm focus:border-[var(--border-strong)] focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs text-[var(--text-secondary)]">Username</label>
              <input
                type="text"
                required
                minLength={3}
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="elenarostova"
                className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-primary)] px-3 py-2 text-sm focus:border-[var(--border-strong)] focus:outline-none"
              />
            </div>
          </>
        ) : null}

        <div>
          <label className="mb-1 block text-xs text-[var(--text-secondary)]">Email</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-primary)] px-3 py-2 text-sm focus:border-[var(--border-strong)] focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1 block text-xs text-[var(--text-secondary)]">Password</label>
          <input
            type="password"
            required
            minLength={8}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-primary)] px-3 py-2 text-sm focus:border-[var(--border-strong)] focus:outline-none"
          />
        </div>

        {error ? <p className="text-xs text-red-400">{error}</p> : null}

        <Button type="submit" variant="primary" isLoading={isLoading} className="w-full">
          {isSignUp ? 'Create account' : 'Sign in'}
        </Button>

        <Button
          type="button"
          variant="secondary"
          disabled={isLoading}
          onClick={handleDemoLogin}
          className="w-full"
        >
          1-Click Demo Account Login
        </Button>
      </form>

      <p className="mt-4 text-center text-xs text-[var(--text-secondary)]">
        {isSignUp ? 'Already have an account? ' : 'No account yet? '}
        <button
          type="button"
          onClick={() => {
            clearError();
            openAuthModal(isSignUp ? 'signin' : 'signup');
          }}
          className="font-semibold text-[#1A8917] hover:underline"
        >
          {isSignUp ? 'Sign in' : 'Create one'}
        </button>
      </p>
    </Modal>
  );
}

