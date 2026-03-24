import apiClient from './client';
import type {
  AuthResponse,
  LoginPayload,
  RegisterFreelancerPayload,
  RegisterClientPayload,
} from '../types';

export const login = async (payload: LoginPayload): Promise<AuthResponse> => {
  const { data } = await apiClient.post<AuthResponse>('/auth/login', payload);
  return data;
};

export const registerFreelancer = async (
  payload: RegisterFreelancerPayload,
): Promise<AuthResponse> => {
  const { data } = await apiClient.post<AuthResponse>(
    '/auth/register/freelancer',
    payload,
  );
  return data;
};

export const registerClient = async (
  payload: RegisterClientPayload,
): Promise<AuthResponse> => {
  const { data } = await apiClient.post<AuthResponse>(
    '/auth/register/client',
    payload,
  );
  return data;
};

export const logout = async (): Promise<void> => {
  await apiClient.post('/auth/logout');
};
