import apiClient from './api-client';
import { Campaign, PaginatedResponse, ApiResponse } from '../types';

export const campaignService = {
  async list(params?: { page?: number; limit?: number; platform?: string; status?: string }) {
    const res = await apiClient.get<PaginatedResponse<Campaign>>('/campaigns', { params });
    return res.data;
  },

  async getById(id: string) {
    const res = await apiClient.get<ApiResponse<Campaign>>(`/campaigns/${id}`);
    return res.data.data;
  },

  async create(data: Partial<Campaign>) {
    const res = await apiClient.post<ApiResponse<Campaign>>('/campaigns', data);
    return res.data.data;
  },

  async update(id: string, data: Partial<Campaign>) {
    const res = await apiClient.put<ApiResponse<Campaign>>(`/campaigns/${id}`, data);
    return res.data.data;
  },

  async getMyCampaigns(params?: { page?: number; limit?: number; status?: string }) {
    const res = await apiClient.get<PaginatedResponse<Campaign>>('/campaigns/me', { params });
    return res.data;
  },
};
