import { useEffect, useState } from 'react';
import { useAuthStore } from '@store/auth.store';
import { authService } from '@services/auth.service';
import { User, AuthCredentials, UserRole } from '../types/index';
import { logger } from '@utils/logger';

interface UseAuthReturn {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  error: string | null;
  login: (credentials: AuthCredentials) => Promise<void>;
  register: (
    credentials: AuthCredentials,
    role: UserRole,
    profile: { name: string; location: string; timezone: string }
  ) => Promise<void>;
  logout: () => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  clearError: () => void;
}

export const useAuth = (): UseAuthReturn => {
  const {
    user,
    isLoading,
    isAuthenticated,
    error,
    setUser,
    setLoading,
    setError,
    clearError,
    logout,
  } = useAuthStore();
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    const initializeAuth = async () => {
      try {
        setLoading(true);
        const currentUser = await authService.getCurrentUser();
        setUser(currentUser);
      } catch (err) {
        logger.error('Auth initialization error', err);
      } finally {
        setLoading(false);
        setIsInitialized(true);
      }
    };

    if (!isInitialized) {
      initializeAuth();
    }
  }, [isInitialized, setLoading, setUser]);

  const login = async (credentials: AuthCredentials): Promise<void> => {
    try {
      setLoading(true);
      setError(null);
      const user = await authService.login(credentials);
      setUser(user);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Login failed';
      setError(errorMessage);
      logger.error('Login error', err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const register = async (
    credentials: AuthCredentials,
    role: UserRole,
    profile: { name: string; location: string; timezone: string }
  ): Promise<void> => {
    try {
      setLoading(true);
      setError(null);
      const user = await authService.register(credentials, role, profile);
      setUser(user);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Registration failed';
      setError(errorMessage);
      logger.error('Registration error', err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const resetPassword = async (email: string): Promise<void> => {
    try {
      setLoading(true);
      setError(null);
      await authService.resetPassword(email);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Password reset failed';
      setError(errorMessage);
      logger.error('Password reset error', err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return {
    user,
    isLoading,
    isAuthenticated,
    error,
    login,
    register,
    logout,
    resetPassword,
    clearError,
  };
};
