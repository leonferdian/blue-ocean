import { firebaseService } from './firebase.service';
import { logger } from '../utils/logger';
import type { User, AuthCredentials, UserRole } from '../types/index';

class AuthService {
  async register(
    credentials: AuthCredentials,
    role: UserRole,
    profile: { name: string; location: string; timezone: string }
  ): Promise<User> {
    try {
      logger.info('Starting user registration', { email: credentials.email, role });

      const user = await firebaseService.registerWithEmail(credentials, {
        role,
        profile: {
          name: profile.name,
          location: profile.location,
          timezone: profile.timezone,
          avatar: '',
        },
      });

      logger.info('User registration completed', { uid: user.uid });
      return user;
    } catch (error) {
      logger.error('Registration error', error);
      throw error;
    }
  }

  async login(credentials: AuthCredentials): Promise<User> {
    try {
      logger.info('Starting user login', { email: credentials.email });

      const user = await firebaseService.loginWithEmail(credentials);

      logger.info('User login completed', { uid: user.uid });
      return user;
    } catch (error) {
      logger.error('Login error', error);
      throw error;
    }
  }

  async logout(): Promise<void> {
    try {
      logger.info('Starting user logout');
      await firebaseService.logout();
      logger.info('User logout completed');
    } catch (error) {
      logger.error('Logout error', error);
      throw error;
    }
  }

  async resetPassword(email: string): Promise<void> {
    try {
      logger.info('Starting password reset', { email });
      await firebaseService.resetPassword(email);
      logger.info('Password reset email sent', { email });
    } catch (error) {
      logger.error('Password reset error', error);
      throw error;
    }
  }

  async getCurrentUser(): Promise<User | null> {
    try {
      const firebaseUser = firebaseService.getCurrentUser();
      if (!firebaseUser) {
        return null;
      }

      const user = await firebaseService.getUser(firebaseUser.uid);
      return user;
    } catch (error) {
      logger.error('Failed to get current user', error);
      return null;
    }
  }

  async updateProfile(uid: string, profileData: Partial<User>): Promise<void> {
    try {
      logger.info('Updating user profile', { uid });
      await firebaseService.updateUser(uid, profileData);
      logger.info('User profile updated', { uid });
    } catch (error) {
      logger.error('Profile update error', error);
      throw error;
    }
  }

  onAuthStateChanged(callback: (user: User | null) => void): () => void {
    return firebaseService.onAuthStateChanged(async (firebaseUser) => {
      if (firebaseUser) {
        const user = await firebaseService.getUser(firebaseUser.uid);
        callback(user);
      } else {
        callback(null);
      }
    });
  }
}

export const authService = new AuthService();
