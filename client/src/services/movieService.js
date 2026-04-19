import API from './api';

const movieService = {
  // ========== MOVIES ==========
  fetchMovies: async (params) => {
    try {
      console.log('[movieService] fetchMovies params:', params);
      const response = await API.get('/movies', { params });
      console.log('[movieService] fetchMovies response:', response.data);
      return response.data.data;
    } catch (error) {
      console.error('[movieService] fetchMovies error:', error.message);
      return { items: [], total: 0, page: 1, limit: 12, totalPages: 0 };
    }
  },

  fetchMovie: async (id) => {
    try {
      const response = await API.get(`/movies/${id}`);
      return response.data.data;
    } catch (error) {
      console.error('[movieService] fetchMovie error:', error.message);
      return null;
    }
  },

  fetchTrending: async () => {
    try {
      console.log('[movieService] fetchTrending called');
      const response = await API.get('/movies/trending');
      console.log('[movieService] fetchTrending response:', response.data);
      return response.data.data || [];
    } catch (error) {
      console.error('[movieService] fetchTrending error:', error.message);
      return [];
    }
  },

  fetchTopRated: async () => {
    try {
      const response = await API.get('/movies/top-rated');
      return response.data.data || [];
    } catch (error) {
      console.error('[movieService] fetchTopRated error:', error.message);
      return [];
    }
  },

  fetchFeatured: async () => {
    try {
      const response = await API.get('/movies/featured');
      return response.data.data || [];
    } catch (error) {
      console.error('[movieService] fetchFeatured error:', error.message);
      return [];
    }
  },

  fetchNewReleases: async () => {
    try {
      const response = await API.get('/movies/new-releases');
      return response.data.data || [];
    } catch (error) {
      console.error('[movieService] fetchNewReleases error:', error.message);
      return [];
    }
  },

  fetchMoviesByCountry: async (country) => {
    try {
      console.log('[movieService] fetchMoviesByCountry:', country);
      const response = await API.get(`/movies/country/${encodeURIComponent(country)}`);
      return response.data.data || [];
    } catch (error) {
      console.error(`[movieService] fetchMoviesByCountry(${country}) error:`, error.message);
      return [];
    }
  },

  fetchContinueWatching: async () => {
    try {
      const response = await API.get('/movies/continue-watching');
      return response.data.data || [];
    } catch (error) {
      console.error('[movieService] fetchContinueWatching error:', error.message);
      return [];
    }
  },

  fetchCategories: async () => {
    try {
      console.log('[movieService] fetchCategories called');
      const response = await API.get('/categories');
      console.log('[movieService] fetchCategories response:', response.data);
      return response.data.data || [];
    } catch (error) {
      console.error('[movieService] fetchCategories error:', error.message);
      return [];
    }
  },

  searchMovies: async (query) => {
    try {
      const response = await API.get('/movies/search', { params: { q: query } });
      return response.data.data || { items: [], total: 0 };
    } catch (error) {
      console.error('[movieService] searchMovies error:', error.message);
      return { items: [], total: 0 };
    }
  },

  // ========== MUSIC ==========
  fetchMusic: async (params) => {
    try {
      console.log('[movieService] fetchMusic called');
      const response = await API.get('/music', { params });
      console.log('[movieService] fetchMusic response:', response.data);
      return response.data.data || { items: [], total: 0 };
    } catch (error) {
      console.error('[movieService] fetchMusic error:', error.message);
      return { items: [], total: 0 };
    }
  },

  searchMusic: async (query) => {
    try {
      const response = await API.get('/music/search', { params: { q: query } });
      return response.data.data || { items: [], total: 0 };
    } catch (error) {
      console.error('[movieService] searchMusic error:', error.message);
      return { items: [], total: 0 };
    }
  },

  // ========== COMBINED TRENDING ==========
  fetchCombinedTrending: async () => {
    try {
      const response = await API.get('/trending');
      return response.data.data || { movies: [], music: [] };
    } catch (error) {
      console.error('[movieService] fetchCombinedTrending error:', error.message);
      return { movies: [], music: [] };
    }
  },
};

export default movieService;
