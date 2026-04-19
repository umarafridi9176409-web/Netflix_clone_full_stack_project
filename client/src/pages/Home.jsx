import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import HeroBanner from '../components/HeroBanner';
import MovieCarousel from '../components/MovieCarousel';
import MusicCarousel from '../components/MusicCarousel';
import SearchBar from '../components/SearchBar';
import SkeletonCard from '../components/SkeletonCard';
import movieService from '../services/movieService';
import useDebounce from '../hooks/useDebounce';

export default function Home() {
  const [featured, setFeatured] = useState(null);
  const [movies, setMovies] = useState([]);
  const [trending, setTrending] = useState([]);
  const [topRated, setTopRated] = useState([]);
  const [newReleases, setNewReleases] = useState([]);
  const [hollywoodMovies, setHollywoodMovies] = useState([]);
  const [bollywoodMovies, setBollywoodMovies] = useState([]);
  const [koreanMovies, setKoreanMovies] = useState([]);
  const [pakistaniMovies, setPakistaniMovies] = useState([]);
  const [musicItems, setMusicItems] = useState([]);
  const [search, setSearch] = useState('');
  const [searchResults, setSearchResults] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const debouncedSearch = useDebounce(search);

  // Initial data load
  useEffect(() => {
    async function loadAllData() {
      setLoading(true);
      setError(null);
      try {
        console.log('[Home] Loading all data...');
        
        const [
          movieList,
          trendingList,
          topRatedList,
          newReleasesList,
          hollywood,
          bollywood,
          korean,
          pakistani,
          musicData,
        ] = await Promise.all([
          movieService.fetchMovies({ limit: 12 }),
          movieService.fetchTrending(),
          movieService.fetchTopRated(),
          movieService.fetchNewReleases(),
          movieService.fetchMoviesByCountry('USA'),
          movieService.fetchMoviesByCountry('India'),
          movieService.fetchMoviesByCountry('South Korea'),
          movieService.fetchMoviesByCountry('Pakistan'),
          movieService.fetchMusic(),
        ]);

        console.log('[Home] Data loaded:', {
          movies: movieList?.items?.length || 0,
          trending: trendingList?.length || 0,
          topRated: topRatedList?.length || 0,
          newReleases: newReleasesList?.length || 0,
          hollywood: hollywood?.length || 0,
          bollywood: bollywood?.length || 0,
          korean: korean?.length || 0,
          pakistani: pakistani?.length || 0,
          music: musicData?.items?.length || 0,
        });

        setMovies(movieList?.items || []);
        setTrending(trendingList || []);
        setTopRated(topRatedList || []);
        setNewReleases(newReleasesList || []);
        setHollywoodMovies(hollywood || []);
        setBollywoodMovies(bollywood || []);
        setKoreanMovies(korean || []);
        setPakistaniMovies(pakistani || []);
        setMusicItems(musicData?.items || []);

        // Set featured from trending or all movies
        const featuredMovie = trendingList?.[0] || movieList?.items?.[0] || null;
        setFeatured(featuredMovie);
      } catch (err) {
        console.error('[Home] Error loading data:', err);
        setError('Failed to load content. Please check that the server is running.');
      } finally {
        setLoading(false);
      }
    }
    loadAllData();
  }, []);

  // Search effect
  useEffect(() => {
    if (!debouncedSearch || debouncedSearch.trim().length < 2) {
      setSearchResults(null);
      return;
    }

    async function doSearch() {
      try {
        console.log('[Home] Searching:', debouncedSearch);
        const results = await movieService.searchMovies(debouncedSearch);
        console.log('[Home] Search results:', results);
        setSearchResults(results?.items || []);
      } catch (err) {
        console.error('[Home] Search error:', err);
        setSearchResults([]);
      }
    }
    doSearch();
  }, [debouncedSearch]);

  // Prepare banner movies array
  const bannerMovies = useMemo(() => {
    if (featured) {
      return [featured, ...(trending.slice(0, 4) || [])].slice(0, 5);
    }
    return trending.slice(0, 5);
  }, [featured, trending]);

  // Determine display movies
  const displayMovies = searchResults !== null ? searchResults : movies;
  const isSearching = searchResults !== null;

  return (
    <main className="relative min-h-screen w-full overflow-x-hidden">
      <div className="mx-auto max-w-7xl px-4 pb-16 pt-4 sm:px-6 lg:px-8">
        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="mb-8"
        >
          <SearchBar value={search} onChange={(e) => setSearch(e.target.value)} />
        </motion.div>

        {/* Error State */}
        {error && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8 p-6 rounded-xl bg-red-500/10 border border-red-500/30 text-center"
          >
            <p className="text-red-400 text-lg font-semibold mb-2">⚠️ Connection Error</p>
            <p className="text-gray-400">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="mt-4 px-6 py-2 bg-[#e50914] text-white rounded-lg hover:bg-[#f40612] transition"
            >
              Retry
            </button>
          </motion.div>
        )}

        {/* Loading State */}
        {loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            {/* Hero skeleton */}
            <div className="w-full h-96 md:h-[500px] bg-gradient-to-r from-[#1a1a1a] via-[#2a2a2a] to-[#1a1a1a] rounded-xl animate-pulse mb-12" />
            
            {/* Row skeletons */}
            {[1, 2, 3].map((row) => (
              <div key={row} className="mb-12">
                <div className="h-8 w-48 bg-[#2a2a2a] rounded mb-6 animate-pulse" />
                <div className="flex gap-4 overflow-hidden">
                  {Array.from({ length: 6 }).map((_, i) => (
                    <SkeletonCard key={i} />
                  ))}
                </div>
              </div>
            ))}
          </motion.div>
        )}

        {/* Content */}
        {!loading && !error && (
          <>
            {/* Search Results Mode */}
            {isSearching && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mb-8"
              >
                <h2 className="text-2xl font-bold text-white mb-2">
                  Search Results for "{debouncedSearch}"
                </h2>
                <p className="text-gray-400 text-sm mb-6">
                  Found {displayMovies.length} {displayMovies.length === 1 ? 'result' : 'results'}
                </p>
                {displayMovies.length > 0 ? (
                  <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {displayMovies.map((movie, index) => (
                      <motion.div
                        key={movie.id}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.03 }}
                      >
                        <div className="group relative rounded-xl overflow-hidden bg-[#1a1a1a] shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer"
                          onClick={() => window.location.href = `/movie/${movie.id}`}
                        >
                          <div className="relative h-64 w-full overflow-hidden">
                            <img
                              src={movie.thumbnail}
                              alt={movie.title}
                              className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-500"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                          </div>
                          <div className="p-4">
                            <h3 className="font-bold text-white line-clamp-2 mb-2 group-hover:text-[#e50914] transition">
                              {movie.title}
                            </h3>
                            <div className="flex justify-between text-xs text-gray-400">
                              <span>⭐ {Number(movie.rating)?.toFixed(1)}</span>
                              <span>{movie.year}</span>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-16">
                    <p className="text-gray-400 text-lg">No results found for "{debouncedSearch}"</p>
                    <p className="text-gray-500 text-sm mt-2">Try a different search term</p>
                  </div>
                )}
              </motion.div>
            )}

            {/* Normal Browse Mode */}
            {!isSearching && (
              <>
                {/* Hero Banner */}
                {bannerMovies.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                  >
                    <HeroBanner movies={bannerMovies} />
                  </motion.div>
                )}

                {/* Movie & Music Rows */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="space-y-2"
                >
                  {/* Trending Movies */}
                  {trending.length > 0 && (
                    <MovieCarousel
                      title="🔥 Trending Now"
                      subtitle="What's hot right now"
                      movies={trending}
                    />
                  )}

                  {/* Top Rated */}
                  {topRated.length > 0 && (
                    <MovieCarousel
                      title="⭐ Top Rated"
                      subtitle="Highest rated movies"
                      movies={topRated}
                    />
                  )}

                  {/* New Releases */}
                  {newReleases.length > 0 && (
                    <MovieCarousel
                      title="🆕 New Releases"
                      subtitle="Recently released"
                      movies={newReleases}
                    />
                  )}

                  {/* Hollywood */}
                  {hollywoodMovies.length > 0 && (
                    <MovieCarousel
                      title="🎬 Hollywood"
                      subtitle="Best of American cinema"
                      movies={hollywoodMovies}
                    />
                  )}

                  {/* Bollywood */}
                  {bollywoodMovies.length > 0 && (
                    <MovieCarousel
                      title="🇮🇳 Bollywood"
                      subtitle="Hit Indian movies"
                      movies={bollywoodMovies}
                    />
                  )}

                  {/* Korean Drama */}
                  {koreanMovies.length > 0 && (
                    <MovieCarousel
                      title="🇰🇷 Korean Cinema"
                      subtitle="Best Korean movies & drama"
                      movies={koreanMovies}
                    />
                  )}

                  {/* Pakistani */}
                  {pakistaniMovies.length > 0 && (
                    <MovieCarousel
                      title="🇵🇰 Pakistani"
                      subtitle="Lollywood & Pakistani cinema"
                      movies={pakistaniMovies}
                    />
                  )}

                  {/* Music Section */}
                  {musicItems.length > 0 && (
                    <MusicCarousel
                      title="Music"
                      subtitle="Listen to trending tracks"
                      musicItems={musicItems}
                    />
                  )}

                  {/* Popular on Clone */}
                  {movies.length > 0 && (
                    <MovieCarousel
                      title="🎥 Popular on Netflix Clone"
                      subtitle="Discover trending content"
                      movies={movies}
                    />
                  )}

                  {/* Empty State */}
                  {movies.length === 0 && trending.length === 0 && topRated.length === 0 && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="text-center py-16"
                    >
                      <div className="text-6xl mb-4">🎬</div>
                      <p className="text-gray-400 text-lg mb-2">No content available yet</p>
                      <p className="text-gray-500 text-sm">
                        Run <code className="bg-white/10 px-2 py-1 rounded">npm run seed</code> in the server directory to populate the database
                      </p>
                    </motion.div>
                  )}
                </motion.div>
              </>
            )}
          </>
        )}
      </div>

      {/* Background Glow */}
      <div className="fixed -z-10 inset-0 pointer-events-none">
        <div className="absolute inset-0 opacity-40" />
      </div>
    </main>
  );
}
