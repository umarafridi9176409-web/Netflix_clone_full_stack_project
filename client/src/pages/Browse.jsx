import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { Film, Music, Search } from 'lucide-react';
import FilterBar from '../components/FilterBar';
import MovieCarousel from '../components/MovieCarousel';
import MusicCard from '../components/MusicCard';
import SearchBar from '../components/SearchBar';
import SkeletonCard from '../components/SkeletonCard';
import movieService from '../services/movieService';

export default function Browse() {
  const [activeTab, setActiveTab] = useState('movies');
  const [categories, setCategories] = useState([]);
  const [movies, setMovies] = useState([]);
  const [musicItems, setMusicItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState({ category: 'all', year: 'all', rating: 'all' });
  const [error, setError] = useState(null);

  // Fetch categories
  useEffect(() => {
    async function loadCategories() {
      try {
        const response = await movieService.fetchCategories();
        if (response) setCategories(response);
      } catch (error) {
        console.error('Failed to load categories:', error);
      }
    }
    loadCategories();
  }, []);

  // Fetch movies
  useEffect(() => {
    if (activeTab !== 'movies') return;

    async function loadMovies() {
      setLoading(true);
      setError(null);
      try {
        const params = { limit: 50 };

        if (search && search.length >= 2) params.search = search;
        if (filters.category !== 'all') params.categoryId = filters.category;
        if (filters.year !== 'all') params.year = filters.year;
        if (filters.rating !== 'all') params.rating = parseInt(filters.rating);

        console.log('[Browse] Loading movies with params:', params);
        const response = await movieService.fetchMovies(params);
        console.log('[Browse] Movies loaded:', response);
        setMovies(response?.items || []);
      } catch (error) {
        console.error('Failed to load movies:', error);
        setError('Failed to load movies');
      } finally {
        setLoading(false);
      }
    }

    loadMovies();
  }, [search, filters, activeTab]);

  // Fetch music
  useEffect(() => {
    if (activeTab !== 'music') return;

    async function loadMusic() {
      setLoading(true);
      setError(null);
      try {
        console.log('[Browse] Loading music...');
        const response = await movieService.fetchMusic();
        console.log('[Browse] Music loaded:', response);
        setMusicItems(response?.items || []);
      } catch (error) {
        console.error('Failed to load music:', error);
        setError('Failed to load music');
      } finally {
        setLoading(false);
      }
    }

    loadMusic();
  }, [activeTab]);

  const tabs = [
    { id: 'movies', label: 'Movies', icon: Film },
    { id: 'music', label: 'Music', icon: Music },
  ];

  return (
    <main className="min-h-screen bg-gradient-to-b from-[#0f0f0f] to-[#1a1a1a]">
      <div className="mx-auto max-w-7xl px-4 pb-20 pt-6 sm:px-6 lg:px-8">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl md:text-5xl font-black gradient-text mb-2">Browse All</h1>
          <p className="text-gray-400">Discover all movies, shows, and music</p>
        </motion.div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="flex gap-2 mb-6"
        >
          {tabs.map((tab) => (
            <motion.button
              key={tab.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-300 ${
                activeTab === tab.id
                  ? 'bg-[#e50914] text-white shadow-lg shadow-[#e50914]/25'
                  : 'bg-white/10 text-gray-300 hover:bg-white/20'
              }`}
            >
              <tab.icon size={18} />
              {tab.label}
            </motion.button>
          ))}
        </motion.div>

        {/* Movies Tab */}
        <AnimatePresence mode="wait">
          {activeTab === 'movies' && (
            <motion.div
              key="movies"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3 }}
            >
              {/* Search Bar */}
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                <SearchBar value={search} onChange={(e) => setSearch(e.target.value)} />
              </motion.div>

              {/* Filter Bar */}
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <FilterBar onFilterChange={setFilters} categories={categories} />
              </motion.div>

              {/* Results Count */}
              {!loading && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-sm text-gray-400 mb-6"
                >
                  Found {movies.length} {movies.length === 1 ? 'movie' : 'movies'}
                </motion.p>
              )}

              {/* Loading */}
              {loading && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
                >
                  {Array.from({ length: 12 }).map((_, i) => (
                    <SkeletonCard key={i} />
                  ))}
                </motion.div>
              )}

              {/* Movies Grid */}
              {!loading && movies.length > 0 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
                >
                  {movies.map((movie, index) => (
                    <motion.div
                      key={movie.id}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.02 }}
                    >
                      <div
                        className="group relative rounded-xl overflow-hidden bg-[#1a1a1a] shadow-lg hover:shadow-2xl hover:scale-[1.03] transition-all duration-300 cursor-pointer"
                        onClick={() => window.location.href = `/movie/${movie.id}`}
                      >
                        <div className="relative h-64 w-full overflow-hidden">
                          <img
                            src={movie.thumbnail}
                            alt={movie.title}
                            className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-500"
                            onError={(e) => e.target.src = 'https://via.placeholder.com/320x180?text=No+Image'}
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                          {movie.trending && (
                            <span className="absolute top-3 left-3 bg-gradient-to-r from-[#e50914] to-[#f40612] text-white text-xs font-bold px-3 py-1 rounded-full">
                              🔥 Trending
                            </span>
                          )}
                        </div>
                        <div className="p-4">
                          <h3 className="font-bold text-white line-clamp-2 mb-2 group-hover:text-[#e50914] transition">
                            {movie.title}
                          </h3>
                          <p className="text-gray-400 text-xs line-clamp-2 mb-3">{movie.description}</p>
                          <div className="flex justify-between items-center text-xs text-gray-400">
                            <span className="text-yellow-400 font-semibold">⭐ {Number(movie.rating)?.toFixed(1)}</span>
                            <span>{movie.year}</span>
                            {movie.country && (
                              <span className="bg-white/10 px-2 py-0.5 rounded-full">{movie.country}</span>
                            )}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              )}

              {/* Empty */}
              {!loading && movies.length === 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center py-20"
                >
                  <div className="text-6xl mb-4">🎬</div>
                  <p className="text-xl text-gray-400 mb-4">No movies found</p>
                  <p className="text-gray-500">Try adjusting your filters or search term</p>
                </motion.div>
              )}
            </motion.div>
          )}

          {/* Music Tab */}
          {activeTab === 'music' && (
            <motion.div
              key="music"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              {/* Loading */}
              {loading && (
                <div className="grid gap-4 grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
                  {Array.from({ length: 12 }).map((_, i) => (
                    <SkeletonCard key={i} variant="music" />
                  ))}
                </div>
              )}

              {/* Music Grid */}
              {!loading && musicItems.length > 0 && (
                <>
                  <p className="text-sm text-gray-400 mb-6">
                    {musicItems.length} tracks available
                  </p>
                  <div className="grid gap-4 grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
                    {musicItems.map((item, index) => (
                      <motion.div
                        key={item.id || index}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.03 }}
                      >
                        <MusicCard music={item} />
                      </motion.div>
                    ))}
                  </div>
                </>
              )}

              {/* Empty */}
              {!loading && musicItems.length === 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center py-20"
                >
                  <div className="text-6xl mb-4">🎵</div>
                  <p className="text-xl text-gray-400 mb-4">No music found</p>
                  <p className="text-gray-500">Music content will appear here when available</p>
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Error */}
        {error && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-8 p-6 rounded-xl bg-red-500/10 border border-red-500/30 text-center"
          >
            <p className="text-red-400">{error}</p>
          </motion.div>
        )}
      </div>
    </main>
  );
}
