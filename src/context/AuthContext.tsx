import { useState, useEffect, useCallback, type ReactNode } from 'react';
import type {
  User,
  LoginPayload,
  RegisterFreelancerPayload,
  RegisterClientPayload,
} from '../types';
import * as authApi from '../api/auth';
import { getProfile } from '../api/profile';
import { AuthContext, type AuthContextType } from './AuthContextType';

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(
    () => localStorage.getItem('token'),
  );
  const [isLoading, setIsLoading] = useState(true);

  const saveAuth = (user: User, token: string) => {
    setUser(user);
    setToken(token);
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));
  };

  const clearAuth = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  };

  useEffect(() => {
    const hydrate = async () => {
      if (!token) {
        setIsLoading(false);
        return;
      }
      try {
        const userData = await getProfile();
        setUser(userData);
        localStorage.setItem('user', JSON.stringify(userData));
      } catch {
        clearAuth();
      } finally {
        setIsLoading(false);
      }
    };
    hydrate();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const login = useCallback(async (payload: LoginPayload) => {
    const response = await authApi.login(payload);
    saveAuth(response.user, response.token);
  }, []);

  const registerFreelancer = useCallback(
    async (payload: RegisterFreelancerPayload) => {
      const response = await authApi.registerFreelancer(payload);
      saveAuth(response.user, response.token);
    },
    [],
  );

  const registerClient = useCallback(
    async (payload: RegisterClientPayload) => {
      const response = await authApi.registerClient(payload);
      saveAuth(response.user, response.token);
    },
    [],
  );

  const logout = useCallback(async () => {
    try {
      await authApi.logout();
    } catch {
      // Token might already be invalid — still clear locally
    } finally {
      clearAuth();
    }
  }, []);

  const refreshUser = useCallback(async () => {
    try {
      const userData = await getProfile();
      setUser(userData);
      localStorage.setItem('user', JSON.stringify(userData));
    } catch {
      // ignore
    }
  }, []);

  const value: AuthContextType = {
    user,
    token,
    isAuthenticated: !!user && !!token,
    isLoading,
    isClient: user?.role === 'client',
    isFreelancer: user?.role === 'freelancer',
    isVerifiedClient: user?.role === 'client' && user?.is_verified === true,
    login,
    registerFreelancer,
    registerClient,
    logout,
    refreshUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
