import apiClient from './client';
import type { User } from '../types';

export const getProfile = async (): Promise<User> => {
  const { data } = await apiClient.get<{ user: User }>('/profile');
  return data.user;
};
