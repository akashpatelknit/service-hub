import { create } from 'zustand';

const MAX_NOTIFICATIONS = 50;

// Ephemeral, in-memory feed of live socket-pushed admin events (new bookings, KYC
// submissions, payment events) — never persisted, mirrors useAuthStore's pattern
// so it can be read outside React via `liveNotificationStore.getState()`.
export const liveNotificationStore = create((set) => ({
  notifications: [],
  unreadCount: 0,
  isConnected: false,

  addNotification: (notification) =>
    set((state) => ({
      notifications: [notification, ...state.notifications].slice(0, MAX_NOTIFICATIONS),
      unreadCount: state.unreadCount + 1,
    })),

  markAsRead: (id) =>
    set((state) => {
      const target = state.notifications.find((n) => n.id === id);
      if (!target || target.isRead) return state;
      return {
        notifications: state.notifications.map((n) => (n.id === id ? { ...n, isRead: true } : n)),
        unreadCount: Math.max(0, state.unreadCount - 1),
      };
    }),

  markAllAsRead: () =>
    set((state) => ({
      notifications: state.notifications.map((n) => ({ ...n, isRead: true })),
      unreadCount: 0,
    })),

  setConnected: (isConnected) => set({ isConnected }),

  reset: () => set({ notifications: [], unreadCount: 0, isConnected: false }),
}));

export const useLiveNotificationStore = () => ({
  notifications: liveNotificationStore((state) => state.notifications),
  unreadCount: liveNotificationStore((state) => state.unreadCount),
  isConnected: liveNotificationStore((state) => state.isConnected),
  addNotification: liveNotificationStore((state) => state.addNotification),
  markAsRead: liveNotificationStore((state) => state.markAsRead),
  markAllAsRead: liveNotificationStore((state) => state.markAllAsRead),
  setConnected: liveNotificationStore((state) => state.setConnected),
  reset: liveNotificationStore((state) => state.reset),
});
