import axios, { AxiosInstance, InternalAxiosRequestConfig } from "axios";
import * as SecureStore from "expo-secure-store";
import { ApiResponse } from "../types";

const API_BASE_URL =
  process.env.EXPO_PUBLIC_API_URL || "http://10.21.40.174:3001/api";

const apiClient: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor — attach JWT token
apiClient.interceptors.request.use(
  async (config: InternalAxiosRequestConfig) => {
    const token = await SecureStore.getItemAsync("vibewire_auth_token");
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error),
);

// Response interceptor — unwrap envelope, handle 401
apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid — will be handled by the auth store
      await SecureStore.deleteItemAsync("vibewire_auth_token");
      await SecureStore.deleteItemAsync("vibewire_user");
    }
    return Promise.reject(error);
  },
);

export default apiClient;

// Helper to extract data from the standard { success, message, data } envelope
export function unwrap<T>(response: { data: ApiResponse<T> }): T {
  return response.data.data;
}
