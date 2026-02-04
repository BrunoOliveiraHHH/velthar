// src/api/useApi.ts
import { api } from 'boot/axios';
import type ApiResponse from 'src/models/utils/ApiResponse';

export const useApi = {
  async get<T>(url: string): Promise<T> {
    const response = await api.get<ApiResponse<T>>(url);
    return response.data.dados;
  },

  async post<T, B>(url: string, body: B): Promise<T> {
    const response = await api.post<ApiResponse<T>>(url, body);
    return response.data.dados;
  },

  async put<T, B>(url: string, body: B): Promise<T> {
    const response = await api.put<ApiResponse<T>>(url, body);
    return response.data.dados;
  },

  async delete<T>(url: string): Promise<T> {
    const response = await api.delete<ApiResponse<T>>(url);
    return response.data.dados;
  },
};
