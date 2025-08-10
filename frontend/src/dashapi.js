// src/api/dashapi.js
import axios from 'axios';
import API_BASE_URL from './config';
const dashapi = axios.create({
  baseURL: "http://10.181.231.100:8000/api/",
  headers: {
    'Content-Type': 'application/json',
  },
});

// Enhanced request interceptor with debugging
dashapi.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('access_token');
    console.log('[DashAPI] Adding token to request:', token ? 'Yes' : 'No');
    
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
      console.log('[DashAPI] Request headers:', config.headers);
    }
    return config;
  },
  (error) => {
    console.error('[DashAPI] Request interceptor error:', error);
    return Promise.reject(error);
  }
);

// Specialized response interceptor for dashboard
dashapi.interceptors.response.use(
  (response) => {
    console.log('[DashAPI] Successful response:', response.config.url);
    return response;
  },
  async (error) => {
    console.error('[DashAPI] Error details:', {
      url: error.config?.url,
      status: error.response?.status,
      data: error.response?.data
    });

    // Handle 403 Forbidden specifically for dashboard
    if (error.response?.status === 403) {
      console.warn('[DashAPI] 403 Forbidden - Redirecting to login');
      localStorage.removeItem('access_token');
      localStorage.removeItem('refresh_token');
      window.location.href = '/login';
    }

    return Promise.reject(error);
  }
);

export default dashapi;