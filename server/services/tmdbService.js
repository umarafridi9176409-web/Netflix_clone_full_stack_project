const axios = require('axios');

const TMDB_BASE_URL = 'https://api.themoviedb.org/3';
const POSTER_BASE  = 'https://image.tmdb.org/t/p/w500';
const BANNER_BASE  = 'https://image.tmdb.org/t/p/original';

// Genre-id → category name
const categoryMapping = {
  28: 'Action', 12: 'Adventure', 16: 'Animation', 35: 'Comedy',
  80: 'Crime', 99: 'Documentary', 18: 'Drama', 10751: 'Family',
  14: 'Fantasy', 36: 'History', 27: 'Horror', 10402: 'Music',
  9648: 'Mystery', 10749: 'Romance', 878: 'Sci-Fi',
  10770: 'Television', 53: 'Thriller', 10752: 'War', 37: 'Western',
};

function hasApiKey() {
  const key = process.env.TMDB_API_KEY;
  return key && key !== 'your_tmdb_api_key' && key.length > 10;
}

// ─── Fetch helpers ──────────────────────────────────────────────
async function fetchTrendingMovies(page = 1) {
  if (!hasApiKey()) return [];
  try {
    const { data } = await axios.get(`${TMDB_BASE_URL}/trending/movie/week`, {
      params: { api_key: process.env.TMDB_API_KEY, page },
    });
    console.log(`[TMDB] Fetched ${data.results?.length || 0} trending movies`);
    return data.results || [];
  } catch (e) {
    console.error('[TMDB] trending error:', e.message);
    return [];
  }
}

async function fetchPopularMovies(page = 1) {
  if (!hasApiKey()) return [];
  try {
    const { data } = await axios.get(`${TMDB_BASE_URL}/movie/popular`, {
      params: { api_key: process.env.TMDB_API_KEY, page },
    });
    console.log(`[TMDB] Fetched ${data.results?.length || 0} popular movies`);
    return data.results || [];
  } catch (e) {
    console.error('[TMDB] popular error:', e.message);
    return [];
  }
}

async function fetchTopRatedMovies(page = 1) {
  if (!hasApiKey()) return [];
  try {
    const { data } = await axios.get(`${TMDB_BASE_URL}/movie/top_rated`, {
      params: { api_key: process.env.TMDB_API_KEY, page },
    });
    console.log(`[TMDB] Fetched ${data.results?.length || 0} top-rated movies`);
    return data.results || [];
  } catch (e) {
    console.error('[TMDB] top_rated error:', e.message);
    return [];
  }
}

async function fetchMoviesByGenre(genreId, page = 1) {
  if (!hasApiKey()) return [];
  try {
    const { data } = await axios.get(`${TMDB_BASE_URL}/discover/movie`, {
      params: { api_key: process.env.TMDB_API_KEY, with_genres: genreId, sort_by: 'popularity.desc', page },
    });
    return data.results || [];
  } catch (e) {
    console.error('[TMDB] genre error:', e.message);
    return [];
  }
}

async function searchTMDB(query, page = 1) {
  if (!hasApiKey()) return [];
  try {
    const { data } = await axios.get(`${TMDB_BASE_URL}/search/movie`, {
      params: { api_key: process.env.TMDB_API_KEY, query, page },
    });
    return data.results || [];
  } catch (e) {
    console.error('[TMDB] search error:', e.message);
    return [];
  }
}

async function getMovieDetails(tmdbId) {
  if (!hasApiKey()) return null;
  try {
    const { data } = await axios.get(`${TMDB_BASE_URL}/movie/${tmdbId}`, {
      params: { api_key: process.env.TMDB_API_KEY, append_to_response: 'credits,videos' },
    });
    return data;
  } catch (e) {
    console.error('[TMDB] details error:', e.message);
    return null;
  }
}

// ─── Normalise a TMDB result → our Movie schema ────────────────
// Rating stays on 0-10 scale (IMDb-style)
function normalizeMovie(item, categoryId = null) {
  const genres = (item.genre_ids || []).map(id => categoryMapping[id]).filter(Boolean);
  const firstGenre = genres[0] || 'Action';

  return {
    tmdbId: item.id,
    title: item.title || item.name || 'Untitled',
    description: item.overview || 'No description available.',
    thumbnail: item.poster_path  ? `${POSTER_BASE}${item.poster_path}`  : null,
    banner:    item.backdrop_path ? `${BANNER_BASE}${item.backdrop_path}` : null,
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    rating: item.vote_average || 0,          // keep as 0-10 IMDb-style
    year: item.release_date ? Number(item.release_date.slice(0, 4)) : new Date().getFullYear(),
    popularity: Math.round((item.popularity || 0) * 10),
    duration: item.runtime || null,
    releaseDate: item.release_date ? new Date(item.release_date) : null,
    genres: JSON.stringify(genres),
    language: item.original_language || 'en',
    country: langToCountry(item.original_language),
    categoryId,
    categoryName: firstGenre,               // used during seeding to look up categoryId
    trending: false,
    featured: false,
  };
}

// Normalise a detailed (single) TMDB movie
function normalizeDetailedMovie(item, categoryId = null) {
  const genres = item.genres ? item.genres.map(g => g.name) : [];
  const cast = item.credits?.cast ? item.credits.cast.slice(0, 5).map(a => a.name) : [];
  const director = item.credits?.crew?.find(c => c.job === 'Director')?.name || null;
  const trailer = item.videos?.results?.find(v => v.type === 'Trailer');

  return {
    tmdbId: item.id,
    title: item.title || item.name || 'Untitled',
    description: item.overview || 'No description available.',
    thumbnail: item.poster_path  ? `${POSTER_BASE}${item.poster_path}`  : null,
    banner:    item.backdrop_path ? `${BANNER_BASE}${item.backdrop_path}` : null,
    videoUrl: trailer ? `https://www.youtube.com/embed/${trailer.key}` : null,
    rating: item.vote_average || 0,
    year: item.release_date ? Number(item.release_date.slice(0, 4)) : new Date().getFullYear(),
    popularity: Math.round((item.popularity || 0) * 10),
    duration: item.runtime || null,
    releaseDate: item.release_date ? new Date(item.release_date) : null,
    genres: JSON.stringify(genres),
    cast: JSON.stringify(cast),
    director,
    language: item.original_language || 'en',
    country: item.production_countries?.map(c => c.name).join(', ') || langToCountry(item.original_language),
    categoryId,
    trending: false,
    featured: false,
  };
}

// Map ISO-639 language code → country label
function langToCountry(lang) {
  const map = {
    en: 'USA', hi: 'India', ko: 'South Korea', ja: 'Japan',
    ur: 'Pakistan', fr: 'France', es: 'Spain', de: 'Germany',
    zh: 'China', pt: 'Brazil', it: 'Italy', ru: 'Russia',
    tr: 'Turkey', ar: 'Egypt', th: 'Thailand', id: 'Indonesia',
    tl: 'Philippines', te: 'India', ta: 'India', ml: 'India',
  };
  return map[lang] || 'USA';
}

module.exports = {
  POSTER_BASE,
  BANNER_BASE,
  hasApiKey,
  fetchTrendingMovies,
  fetchPopularMovies,
  fetchTopRatedMovies,
  fetchMoviesByGenre,
  searchTMDB,
  getMovieDetails,
  normalizeMovie,
  normalizeDetailedMovie,
  categoryMapping,
  langToCountry,
};
