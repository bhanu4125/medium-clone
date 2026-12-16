import { beforeEach, describe, expect, it } from 'vitest';
import { useNotificationStore } from './useNotificationStore';

describe('useNotificationStore', () => {
  beforeEach(() => {
    useNotificationStore.setState({ items: [] });
  });

  it('sets items and marks all notifications read', () => {
    useNotificationStore.getState().setItems([
      { id: '1', message: 'New follower', isRead: false, createdAt: '2026-12-16' },
    ]);
    useNotificationStore.getState().markAllRead();
    expect(useNotificationStore.getState().items[0]?.isRead).toBe(true);
  });
});
