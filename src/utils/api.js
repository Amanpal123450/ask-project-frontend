import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_URL || 'https://ask-project-backend-1.onrender.com/api';

const api = axios.create({
  baseURL: API_BASE,
});

api.interceptors.request.use((config) => {
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default api;
