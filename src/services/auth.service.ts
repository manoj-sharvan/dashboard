import api from './api';
import { LoginCredentials, AuthResponse } from '../shared/types';
import { mockAdminUser, mockStandardUser } from '../mocks/mockData';

export const loginUser = async (credentials: LoginCredentials): Promise<AuthResponse> => {
  // In a real app, it would be:
  // const response = await api.post<AuthResponse>('/auth/login', credentials);
  // return response.data;
  
  // Mocking for now
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (credentials.email === 'admin@example.com') {
        resolve({
          user: mockAdminUser,
          token: 'mock-jwt-token-admin-123',
        });
      } else if (credentials.email === 'user@example.com') {
        resolve({
          user: mockStandardUser,
          token: 'mock-jwt-token-user-456',
        });
      } else {
        reject(new Error('Invalid email or password. Use admin@example.com or user@example.com'));
      }
    }, 1000);
  });
};
