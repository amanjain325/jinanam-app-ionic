import axios from 'axios';
import { authService } from './authService';
import { API_CONFIG } from '@/config/endpoints';
import { RouteUtil } from '@/utils/routeUtil';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || API_CONFIG.BASE_URL;

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Flag to prevent infinite refresh token loops
let isRefreshing = false;
let failedQueue: Array<{ resolve: (value?: any) => void; reject: (reason?: any) => void }> = [];

const processQueue = (error: any, token: string | null = null) => {
  failedQueue.forEach(({ resolve, reject }) => {
    if (error) {
      reject(error);
    } else {
      resolve(token);
    }
  });

  failedQueue = [];
};

api.interceptors.request.use((config) => {
  const token = authService.getAuthToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

class ApiService {
  private loader: { showLoader: () => void; hideLoader: () => void } | null = null;

  setLoader(loader: { showLoader: () => void; hideLoader: () => void }) {
    this.loader = loader;
  }

  private async handleApiCall<T>(apiCall: () => Promise<T>, options: any = { loader: true }): Promise<T> {
    try {
      if (options.loader) {
        this.loader?.showLoader();
      }
      const response = await apiCall();
      return response;
    } catch (error: any) {
      throw error?.response?.data || error;
    } finally {
      if (options.loader) {
        this.loader?.hideLoader();
      }
    }
  }

  async get<T>(url: string, params?: any, options?: any): Promise<any> {
    return this.handleApiCall(() => api.get(url, { params }), options);
  }

  async post<T>(url: string, data?: any, options?: any): Promise<any> {
    return this.handleApiCall(() => api.post(url, data, options));
  }

  async put<T>(url: string, data?: any): Promise<any> {
    return this.handleApiCall(() => api.put(url, data));
  }

  async delete<T>(url: string): Promise<any> {
    return this.handleApiCall(() => api.delete(url));
  }
}

// Create a singleton instance
const apiServiceInstance = new ApiService();

// Export the instance for use in services
export const apiService = apiServiceInstance; 