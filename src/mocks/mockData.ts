import { User, DashboardStats, Notification } from '../shared/types';

export const mockUsers: User[] = Array.from({ length: 50 }, (_, i) => ({
  id: `usr_${i + 1}`,
  name: `User ${i + 1}`,
  email: `user${i + 1}@example.com`,
  role: i % 5 === 0 ? 'Admin' : 'User',
  status: i % 8 === 0 ? 'Inactive' : 'Active',
  lastLogin: new Date(Date.now() - Math.random() * 10000000000).toISOString(),
}));

export const mockAdminUser: User = {
  id: 'adm_1',
  name: 'Admin User',
  email: 'admin@example.com',
  role: 'Admin',
  status: 'Active',
  lastLogin: new Date().toISOString(),
};

export const mockStandardUser: User = {
  id: 'usr_xyz',
  name: 'Standard User',
  email: 'user@example.com',
  role: 'User',
  status: 'Active',
  lastLogin: new Date().toISOString(),
};

export const mockStats: DashboardStats = {
  totalRevenue: 124500,
  totalUsers: 8432,
  newOrders: 145,
  growth: 14.5,
};

export const mockChartData = [
  { name: 'Jan', revenue: 4000, users: 2400 },
  { name: 'Feb', revenue: 3000, users: 1398 },
  { name: 'Mar', revenue: 2000, users: 9800 },
  { name: 'Apr', revenue: 2780, users: 3908 },
  { name: 'May', revenue: 1890, users: 4800 },
  { name: 'Jun', revenue: 2390, users: 3800 },
  { name: 'Jul', revenue: 3490, users: 4300 },
];

export const mockNotifications: Notification[] = [
  {
    id: 'ntf_1',
    title: 'New User Registered',
    message: 'A new user has just joined the platform.',
    type: 'info',
    timestamp: new Date(Date.now() - 1000 * 60 * 5).toISOString(), // 5 mins ago
    isRead: false,
  },
  {
    id: 'ntf_2',
    title: 'Payment Successful',
    message: 'Subscription for Acme Corp has been renewed.',
    type: 'success',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(), // 2 hours ago
    isRead: false,
  },
  {
    id: 'ntf_3',
    title: 'Server Alert',
    message: 'High CPU usage detected on Node-04.',
    type: 'warning',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(), // 1 day ago
    isRead: true,
  },
];
