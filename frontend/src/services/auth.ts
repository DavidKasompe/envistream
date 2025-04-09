import { api } from './api';
import { LoginCredentials, RegisterFormData, AuthResponse, TokenResponse } from '../types/auth';

export const authService = {
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    try {
      const tokenResponse = await api.post<TokenResponse>('/auth/token/', {
        email: credentials.email,
        password: credentials.password
      });
      
      if (tokenResponse.data.access && tokenResponse.data.refresh) {
        localStorage.setItem('token', tokenResponse.data.access);
        localStorage.setItem('refreshToken', tokenResponse.data.refresh);
        
        // Get user profile
        const userResponse = await api.get('/auth/user/');
        
        return {
          token: tokenResponse.data.access,
          refreshToken: tokenResponse.data.refresh,
          user: userResponse.data
        };
      } else {
        throw new Error('Invalid token response');
      }
    } catch (error: any) {
      console.error('Login error:', {
        status: error.response?.status,
        data: error.response?.data,
        message: error.message
      });
      throw error;
    }
  },

  async getUserProfile(): Promise<any> {
    try {
      const response = await api.get('/auth/user/');
      return response.data;
    } catch (error: any) {
      console.error('Get user profile error:', error.response?.data || error.message);
      throw error;
    }
  },

  async register(data: RegisterFormData): Promise<AuthResponse> {
    try {
      // Map frontend form data to backend expected format
      const registerData = {
        email: data.email,
        password: data.password,
        password2: data.confirmPassword
      };

      const response = await api.post('/auth/register/', registerData);
      if (response.data.token) {
        localStorage.setItem('token', response.data.token);
        if (response.data.refreshToken) {
          localStorage.setItem('refreshToken', response.data.refreshToken);
        }
      }
      return response.data;
    } catch (error: any) {
      if (error.response?.data) {
        // Transform backend errors to match frontend field names
        const transformedErrors: any = {};
        if (error.response.data.password) {
          transformedErrors.password = error.response.data.password;
        }
        if (error.response.data.password2) {
          transformedErrors.confirmPassword = error.response.data.password2;
        }
        throw transformedErrors;
      }
      throw error;
    }
  },

  async validateToken(): Promise<AuthResponse> {
    const response = await api.post('/auth/token/verify/');
    return response.data;
  },

  async refreshToken(): Promise<TokenResponse> {
    const refreshToken = localStorage.getItem('refreshToken');
    if (!refreshToken) {
      throw new Error('No refresh token available');
    }
    try {
      const response = await api.post('/auth/token/refresh/', {
        refresh: refreshToken
      });
      if (response.data.access) {
        localStorage.setItem('token', response.data.access);
      }
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  async requestPasswordReset(email: string): Promise<void> {
    await api.post('/auth/password-reset/', { email });
  },

  async resetPassword(token: string, newPassword: string): Promise<void> {
    await api.post('/auth/password-reset/confirm/', {
      token,
      new_password: newPassword
    });
  },

  logout(): void {
    try {
      const refreshToken = localStorage.getItem('refreshToken');
      if (refreshToken) {
        // Blacklist the refresh token
        api.post('/auth/token/blacklist/', {
          refresh: refreshToken
        });
      }
    } catch (error) {
      console.error('Error blacklisting token:', error);
    } finally {
      localStorage.removeItem('token');
      localStorage.removeItem('refreshToken');
    }
  }
};
