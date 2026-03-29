import apiClient from './api-client';
import { InfluencerProfile, PaginatedResponse, ApiResponse } from '../types';

export const influencerService = {
  async list(params?: { page?: number; limit?: number; niche?: string; platform?: string; search?: string }) {
    const res = await apiClient.get<PaginatedResponse<InfluencerProfile>>('/influencers', { params });
    return res.data;
  },

  async getById(id: string) {
    const res = await apiClient.get<ApiResponse<InfluencerProfile>>(`/influencers/${id}`);
    return res.data.data;
  },

  async updateProfile(data: Partial<InfluencerProfile>) {
    const res = await apiClient.put<ApiResponse<InfluencerProfile>>('/influencers/me', data);
    return res.data.data;
  },

  async getMyProfile() {
    const res = await apiClient.get<ApiResponse<InfluencerProfile>>('/influencers/me');
    return res.data.data;
  },
};
