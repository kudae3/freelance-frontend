import apiClient from './client';
import type { Category, Skill } from '../types';

export const getCategories = async (): Promise<Category[]> => {
  const { data } = await apiClient.get<{ categories: Category[] }>(
    '/categories',
  );
  return data.categories;
};

export const getSkills = async (): Promise<Skill[]> => {
  const { data } = await apiClient.get<{ skills: Skill[] }>('/skills');
  return data.skills;
};
