import apiClient from './api-client';
import { Offer, Message, ApiResponse, PaginatedResponse } from '../types';

export const offerService = {
  async getById(id: string) {
    const res = await apiClient.get<ApiResponse<Offer>>(`/offers/${id}`);
    return res.data.data;
  },

  async accept(id: string) {
    const res = await apiClient.post<ApiResponse<Offer>>(`/offers/${id}/accept`);
    return res.data.data;
  },

  async decline(id: string) {
    const res = await apiClient.post<ApiResponse<Offer>>(`/offers/${id}/decline`);
    return res.data.data;
  },

  async counter(id: string, data: { agreedRate: number; notes?: string }) {
    const res = await apiClient.post<ApiResponse<Offer>>(`/offers/${id}/counter`, data);
    return res.data.data;
  },

  async getMyOffers(params?: { page?: number; limit?: number; status?: string }) {
    const res = await apiClient.get<PaginatedResponse<Offer>>('/offers/me', { params });
    return res.data;
  },
};

export const messageService = {
  async getByOffer(offerId: string, params?: { page?: number; limit?: number }) {
    const res = await apiClient.get<PaginatedResponse<Message>>(`/offers/${offerId}/messages`, { params });
    return res.data;
  },

  async send(offerId: string, content: string) {
    const res = await apiClient.post<ApiResponse<Message>>(`/offers/${offerId}/messages`, { content });
    return res.data.data;
  },
};
