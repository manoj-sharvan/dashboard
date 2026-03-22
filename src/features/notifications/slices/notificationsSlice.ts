import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Notification } from '../../../shared/types';
import { mockNotifications } from '../../../mocks/mockData';

interface NotificationsState {
  notifications: Notification[];
  unreadCount: number;
}

const initialState: NotificationsState = {
  notifications: mockNotifications,
  unreadCount: mockNotifications.filter(n => !n.isRead).length,
};

const notificationsSlice = createSlice({
  name: 'notifications',
  initialState,
  reducers: {
    markAsRead(state, action: PayloadAction<string>) {
      const index = state.notifications.findIndex(n => n.id === action.payload);
      if (index !== -1 && !state.notifications[index].isRead) {
        state.notifications[index].isRead = true;
        state.unreadCount = Math.max(0, state.unreadCount - 1);
      }
    },
    markAllAsRead(state) {
      state.notifications.forEach(n => {
        n.isRead = true;
      });
      state.unreadCount = 0;
    },
    addNotification(state, action: PayloadAction<Omit<Notification, 'id' | 'timestamp' | 'isRead'>>) {
      const newNotification: Notification = {
        ...action.payload,
        id: `ntf_${Date.now()}`,
        timestamp: new Date().toISOString(),
        isRead: false,
      };
      state.notifications.unshift(newNotification);
      state.unreadCount += 1;
    },
    clearAll(state) {
      state.notifications = [];
      state.unreadCount = 0;
    },
  },
});

export const { markAsRead, markAllAsRead, addNotification, clearAll } = notificationsSlice.actions;
export default notificationsSlice.reducer;
