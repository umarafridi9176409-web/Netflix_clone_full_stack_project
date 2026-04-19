import axios from 'axios';

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor - add token to all authenticated requests
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('accessToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor - handle token refresh or logout
API.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      // Clear auth data
      localStorage.removeItem('accessToken');
      localStorage.removeItem('refreshToken');
      localStorage.removeItem('user');
      // Redirect to login
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// ========== AUTHENTICATION ENDPOINTS ==========
export const auth = {
  register: (email, password, avatar) => API.post('/auth/register', { email, password, avatar }),
  login: (email, password) => API.post('/auth/login', { email, password }),
  refresh: (refreshToken) => API.post('/auth/refresh', { refreshToken }),
};

// ========== MOVIES ENDPOINTS ==========
export const movies = {
  // Get all movies with filters
  getAll: (params) => API.get('/movies', { params }),
  
  // Get single movie
  getById: (id) => API.get(`/movies/${id}`),
  
  // Get featured movies
  getFeatured: () => API.get('/movies/featured'),
  
  // Get trending movies
  getTrending: (limit = 10) => API.get('/movies/trending', { params: { limit } }),
  
  // Get top rated movies
  getTopRated: (limit = 10) => API.get('/movies/top-rated', { params: { limit } }),
  
  // Get new releases
  getNewReleases: (limit = 10) => API.get('/movies/new-releases', { params: { limit } }),
  
  // Search movies
  search: (query, params = {}) => API.get('/movies/search', { params: { q: query, ...params } }),
  
  // Get movies by category
  getByCategory: (categoryId, params) => API.get(`/movies/category/${categoryId}`, { params }),
  
  // Get similar movies
  getSimilar: (id, limit = 6) => API.get(`/movies/${id}/similar`, { params: { limit } }),
  
  // Admin: Create movie
  create: (movieData) => API.post('/movies', movieData),
  
  // Admin: Update movie
  update: (id, movieData) => API.put(`/movies/${id}`, movieData),
  
  // Admin: Delete movie
  delete: (id) => API.delete(`/movies/${id}`),
};

// ========== CATEGORIES ENDPOINTS ==========
export const categories = {
  getAll: () => API.get('/categories'),
  getById: (id) => API.get(`/categories/${id}`),
  create: (categoryData) => API.post('/categories', categoryData),
};

// ========== FAVORITES ENDPOINTS ==========
export const favorites = {
  // Get all favorites
  getAll: (params) => API.get('/favorites', { params }),
  
  // Get favorite count
  getCount: () => API.get('/favorites/count'),
  
  // Check if movie is favorited
  check: (movieId) => API.get(`/favorites/${movieId}/status`),
  
  // Add to favorites
  add: (movieId) => API.post('/favorites', { movieId }),
  
  // Remove from favorites
  remove: (movieId) => API.delete(`/favorites/${movieId}`),
};

// ========== WATCH HISTORY ENDPOINTS ==========
export const history = {
  // Get watch history
  getAll: (params) => API.get('/history', { params }),
  
  // Get continue watching
  getContinueWatching: (limit = 10) => API.get('/history/continue-watching', { params: { limit } }),
  
  // Get progress for specific movie
  getProgress: (movieId) => API.get(`/history/${movieId}/progress`),
  
  // Save watch progress
  save: (movieId, progress, watchedDuration = 0) => 
    API.post('/history', { movieId, progress, watchedDuration }),
  
  // Clear history
  clear: () => API.delete('/history'),
  
  // Remove specific history entry
  remove: (movieId) => API.delete(`/history/${movieId}`),
};

// ========== USERS ENDPOINTS ==========
export const users = {
  // Get current user profile
  getProfile: () => API.get('/users/profile'),
  
  // Update user profile
  updateProfile: (userData) => API.put('/users/profile', userData),
  
  // Change password
  changePassword: (oldPassword, newPassword) => 
    API.post('/users/change-password', { oldPassword, newPassword }),
};

export default API;
