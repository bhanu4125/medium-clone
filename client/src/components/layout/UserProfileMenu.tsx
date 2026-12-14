'use client';

import { BookOpen, BarChart3, FileText, LogOut, Moon, Sun, User } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { Avatar, Button, DropdownMenu, type DropdownMenuItem } from '@/components/ui';
import { useAuthStore } from '@/stores/useAuthStore';
import { useShellStore } from '@/stores/useShellStore';
import { useThemeStore } from '@/stores/useThemeStore';

export function UserProfileMenu() {
  const router = useRouter();
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const openAuthModal = useShellStore((state) => state.openAuthModal);
  const theme = useThemeStore((state) => state.theme);
  const toggleTheme = useThemeStore((state) => state.toggleTheme);

  if (!user) {
    return (
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="sm" onClick={() => openAuthModal('signin')}>
          Sign in
        </Button>
        <Button variant="primary" size="sm" onClick={() => openAuthModal('signup')}>
          Get started
        </Button>
      </div>
    );
  }

  const items: DropdownMenuItem[] = [
    {
      id: 'profile',
      label: 'Profile',
      icon: <User className="h-4 w-4" />,
      onSelect: () => router.push(`/@${user.username}`),
    },
    {
      id: 'library',
      label: 'Library',
      icon: <BookOpen className="h-4 w-4" />,
      onSelect: () => router.push('/library'),
    },
    {
      id: 'stories',
      label: 'Stories',
      icon: <FileText className="h-4 w-4" />,
      onSelect: () => router.push('/me/stories'),
    },
    {
      id: 'stats',
      label: 'Stats',
      icon: <BarChart3 className="h-4 w-4" />,
      onSelect: () => router.push('/me/stats'),
    },
    {
      id: 'theme',
      label: theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode',
      icon: theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />,
      onSelect: toggleTheme,
      dividerAbove: true,
    },
    {
      id: 'logout',
      label: 'Sign out',
      icon: <LogOut className="h-4 w-4" />,
      onSelect: () => {
        void logout();
      },
      danger: true,
      dividerAbove: true,
    },
  ];

  return (
    <DropdownMenu
      trigger={
        <button
          type="button"
          aria-label="Open user menu"
          className="rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC017]"
        >
          <Avatar src={user.avatarUrl} name={user.name} size="md" />
        </button>
      }
      items={items}
    />
  );
}

