import { createContext } from 'react';
import type {
  User,
  LoginPayload,
  RegisterFreelancerPayload,
  RegisterClientPayload,
} from '../types';

export interface AuthContextType {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  isClient: boolean;
  isFreelancer: boolean;
  isVerifiedClient: boolean;
  login: (payload: LoginPayload) => Promise<void>;
  registerFreelancer: (payload: RegisterFreelancerPayload) => Promise<void>;
  registerClient: (payload: RegisterClientPayload) => Promise<void>;
  logout: () => Promise<void>;
  refreshUser: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextType | undefined>(
  undefined,
);
