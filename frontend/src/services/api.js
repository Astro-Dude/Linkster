import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle auth errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  register: async (userData) => {
    const response = await api.post('/auth/register', userData);
    return response.data;
  },
  
  login: async (credentials) => {
    const response = await api.post('/auth/login', credentials);
    return response.data;
  },
  
  me: async () => {
    const response = await api.get('/auth/me');
    return response.data;
  }
};

// Links API
export const linksAPI = {
  getLinks: async (params = {}) => {
    const response = await api.get('/links', { params });
    return response.data;
  },
  
  createLink: async (linkData) => {
    const response = await api.post('/links', linkData);
    return response.data;
  },
  
  updateLink: async (id, linkData) => {
    const response = await api.patch(`/links/${id}`, linkData);
    return response.data;
  },
  
  deleteLink: async (id) => {
    const response = await api.delete(`/links/${id}`);
    return response.data;
  },
  
  getLink: async (id) => {
    const response = await api.get(`/links/${id}`);
    return response.data;
  }
};

export default api;