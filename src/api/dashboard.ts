import apiClient from './client';
import type { DashboardResponse } from '../types';

export const getDashboard = async (): Promise<DashboardResponse> => {
  const { data } = await apiClient.get<DashboardResponse>('/dashboard');
  return data;
};
