import apiClient, { unwrap } from './api-client';
import { User, LoginPayload, RegisterPayload, AuthTokens } from '../types';

export const authService = {
  async login(payload: LoginPayload) {
    const res = await apiClient.post<{ success: boolean; message: string; data: { user: User; token: string } }>(
      '/auth/login',
      payload
    );
    return res.data.data;
  },

  async register(payload: RegisterPayload) {
    const res = await apiClient.post<{ success: boolean; message: string; data: { user: User; token: string } }>(
      '/auth/register',
      payload
    );
    return res.data.data;
  },

  async getMe() {
    const res = await apiClient.get<{ success: boolean; message: string; data: User }>('/auth/me');
    return res.data.data;
  },
};
