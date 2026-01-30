import axios from 'axios';
import { API_BASE_URL } from '../utils/constants';

/* 🔐 Validate base URL early */
if (!API_BASE_URL) {
  console.error('❌ API_BASE_URL is missing in constants.js');
}

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000, // ⏱ prevents infinite waiting
});

/* 🔐 Request interceptor (safe) */
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');

    if (token) {
      config.headers = config.headers || {};
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

/* ❗ Response interceptor for consistent errors */
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error.response?.data?.message ||
      error.response?.data ||
      error.message ||
      'API Error';

    return Promise.reject(message);
  }
);

/* ===================== AUTH APIs ===================== */

export const authAPI = {
  login: (credentials) => api.post('/auth/login', credentials),
};

/* =================== PRODUCTS APIs =================== */

export const productsAPI = {
  getAllProducts: (limit, skip) =>
    api.get(`/products`, {
      params: { limit, skip },
    }),

  getProductsByCategory: (category, limit, skip) =>
    api.get(`/products/category/${category}`, {
      params: { limit, skip },
    }),

  getCategories: () => api.get('/products/categories'),
};

export default api;
