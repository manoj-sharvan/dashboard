import api from './api';
import { DashboardStats } from '../shared/types';
import { mockStats, mockChartData } from '../mocks/mockData';

export interface DashboardData {
  stats: DashboardStats;
  chartData: any[];
}

export const fetchDashboardStats = async (): Promise<DashboardData> => {
  // const response = await api.get<DashboardData>('/dashboard/data');
  // return response.data;
  
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ stats: mockStats, chartData: mockChartData });
    }, 800);
  });
};
