import api from './api';
import { User } from '../shared/types';
import { mockUsers } from '../mocks/mockData';

export const fetchUsers = async (): Promise<User[]> => {
  // const response = await api.get<User[]>('/users');
  // return response.data;
  
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockUsers);
    }, 600);
  });
};
