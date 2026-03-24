import apiClient from './client';
import type {
  Project,
  PaginatedResponse,
  CreateProjectPayload,
} from '../types';

export interface ProjectFilters {
  category_id?: number;
  status?: string;
  skill_id?: number;
  min_budget?: number;
  max_budget?: number;
  search?: string;
  page?: number;
  per_page?: number;
}

export const getProjects = async (
  filters?: ProjectFilters,
): Promise<PaginatedResponse<Project>> => {
  const { data } = await apiClient.get<PaginatedResponse<Project>>(
    '/projects',
    { params: filters },
  );
  return data;
};

export const getProject = async (id: number): Promise<Project> => {
  const { data } = await apiClient.get<{ project: Project }>(
    `/projects/${id}`,
  );
  return data.project;
};

export const createProject = async (
  payload: CreateProjectPayload,
): Promise<Project> => {
  const { data } = await apiClient.post<{ message: string; project: Project }>(
    '/projects',
    payload,
  );
  return data.project;
};
