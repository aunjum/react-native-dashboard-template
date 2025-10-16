import ApiService from './api.service';
import StorageService from '@utils/storage';
import {STORAGE_KEYS} from '@constants';
import {User} from '@types';

/**
 * Authentication service
 */
class AuthService {
  /**
   * Login user
   */
  async login(email: string, password: string): Promise<User> {
    try {
      const response = await ApiService.post<{user: User; token: string}>('/auth/login', {
        email,
        password,
      });

      // Save token and user data
      await StorageService.setItem(STORAGE_KEYS.AUTH_TOKEN, response.data.token);
      await StorageService.setItem(STORAGE_KEYS.USER_DATA, response.data.user);

      return response.data.user;
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    }
  }

  /**
   * Register user
   */
  async register(name: string, email: string, password: string): Promise<User> {
    try {
      const response = await ApiService.post<{user: User; token: string}>('/auth/register', {
        name,
        email,
        password,
      });

      // Save token and user data
      await StorageService.setItem(STORAGE_KEYS.AUTH_TOKEN, response.data.token);
      await StorageService.setItem(STORAGE_KEYS.USER_DATA, response.data.user);

      return response.data.user;
    } catch (error) {
      console.error('Registration error:', error);
      throw error;
    }
  }

  /**
   * Logout user
   */
  async logout(): Promise<void> {
    try {
      await ApiService.post('/auth/logout');
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      // Clear local storage
      await StorageService.removeItem(STORAGE_KEYS.AUTH_TOKEN);
      await StorageService.removeItem(STORAGE_KEYS.USER_DATA);
    }
  }

  /**
   * Get current user
   */
  async getCurrentUser(): Promise<User | null> {
    try {
      const user = await StorageService.getItem<User>(STORAGE_KEYS.USER_DATA);
      return user;
    } catch (error) {
      console.error('Error getting current user:', error);
      return null;
    }
  }

  /**
   * Check if user is authenticated
   */
  async isAuthenticated(): Promise<boolean> {
    const token = await StorageService.getItem<string>(STORAGE_KEYS.AUTH_TOKEN);
    return !!token;
  }

  /**
   * Refresh token
   */
  async refreshToken(): Promise<string> {
    try {
      const response = await ApiService.post<{token: string}>('/auth/refresh');
      await StorageService.setItem(STORAGE_KEYS.AUTH_TOKEN, response.data.token);
      return response.data.token;
    } catch (error) {
      console.error('Token refresh error:', error);
      throw error;
    }
  }
}

export default new AuthService();

