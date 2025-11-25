import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api/meals';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000, // 10 second timeout
});

// Add response interceptor for better error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.code === 'ECONNREFUSED' || error.message.includes('Network Error')) {
      error.message = 'Backend server is not running. Please start the backend server first.';
    }
    return Promise.reject(error);
  }
);

export const mealAPI = {
  searchMeals: async (query) => {
    const response = await api.get(`/search?q=${encodeURIComponent(query)}`);
    return response.data;
  },

  getCategories: async () => {
    const response = await api.get('/categories');
    return response.data;
  },

  getMealsByCategory: async (category) => {
    const response = await api.get(`/category/${encodeURIComponent(category)}`);
    return response.data;
  },

  getRandomMeal: async () => {
    const response = await api.get('/random');
    return response.data;
  },

  getMealById: async (id) => {
    const response = await api.get(`/${id}`);
    return response.data;
  },
};

export default api;

