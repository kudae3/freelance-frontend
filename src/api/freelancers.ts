import apiClient from './client';
import type { User, PaginatedResponse } from '../types';

export interface FreelancerFilters {
  category_id?: number;
  experience_level?: string;
  skill_id?: number;
  search?: string;
  page?: number;
  per_page?: number;
}

export const getFreelancers = async (
  filters?: FreelancerFilters,
): Promise<PaginatedResponse<User>> => {
  const { data } = await apiClient.get<PaginatedResponse<User>>(
    '/freelancers',
    { params: filters },
  );
  return data;
};

export const getFreelancer = async (id: number): Promise<User> => {
  const { data } = await apiClient.get<{ freelancer: User }>(
    `/freelancers/${id}`,
  );
  return data.freelancer;
};
