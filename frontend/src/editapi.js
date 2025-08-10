// src/api/editapi.js
import axios from 'axios';

const editapi = axios.create({
  baseURL: "http://10.181.231.100:8000/api/",
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor for adding token
editapi.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('access_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
editapi.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401 || error.response?.status === 403) {
      localStorage.removeItem('access_token');
      localStorage.removeItem('refresh_token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default editapi;