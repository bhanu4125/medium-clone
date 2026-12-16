import { create } from 'zustand';

export interface ClientNotification {
  id: string;
  message: string;
  isRead: boolean;
  createdAt: string;
}

interface NotificationState {
  items: ClientNotification[];
  setItems: (items: ClientNotification[]) => void;
  markAllRead: () => void;
}

export const useNotificationStore = create<NotificationState>((set) => ({
  items: [],
  setItems: (items) => set({ items }),
  markAllRead: () =>
    set((state) => ({
      items: state.items.map((item) => ({ ...item, isRead: true })),
    })),
}));
