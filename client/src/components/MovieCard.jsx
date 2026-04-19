import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { Play, Info } from 'lucide-react';
import RatingBadge from './RatingBadge';
import StarRating from './StarRating';

const FALLBACK_POSTER = 'https://via.placeholder.com/400x600/1a1a1a/666?text=No+Poster';

export default function MovieCard({ movie }) {
  const navigate = useNavigate();
  const [showPreview, setShowPreview] = useState(false);
  const [imgError, setImgError] = useState(false);

  const posterUrl = imgError ? FALLBACK_POSTER : (movie.thumbnail || movie.poster || FALLBACK_POSTER);
  const rating = Number(movie.rating) || 0;

  return (
    <motion.div
      whileHover={{ scale: 1.08, y: -15 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 350, damping: 35 }}
      onClick={() => navigate(`/movie/${movie.id}`)}
      className="movie-card-container group relative w-56 shrink-0 overflow-hidden rounded-xl shadow-2xl cursor-pointer"
      onMouseEnter={() => setShowPreview(true)}
      onMouseLeave={() => setShowPreview(false)}
    >
      {/* Movie Poster */}
      <div className="relative h-80 w-full overflow-hidden bg-[#1a1a1a]">
        <motion.img
          src={posterUrl}
          alt={movie.title}
          className="h-full w-full object-cover transition-all duration-500"
          onError={() => setImgError(true)}
          loading="lazy"
          animate={showPreview ? { scale: 1.15, filter: 'brightness(0.4)' } : { scale: 1, filter: 'brightness(1)' }}
        />

        {/* Gradient Overlay always visible at bottom */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />

        {/* IMDb Rating Badge — always visible top-right */}
        {rating > 0 && (
          <div className="absolute top-3 right-3 z-10">
            <RatingBadge rating={rating} size="sm" />
          </div>
        )}

        {/* Badges — top-left */}
        <div className="absolute top-3 left-3 space-y-2 z-10">
          {movie.featured && (
            <motion.span initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}
              className="block bg-gradient-to-r from-[#e50914] to-[#f40612] text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
              ⚡ Featured
            </motion.span>
          )}
          {movie.trending && (
            <motion.span initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}
              className="block bg-gradient-to-r from-yellow-500 to-yellow-600 text-black text-xs font-bold px-3 py-1 rounded-full shadow-lg">
              🔥 Trending
            </motion.span>
          )}
        </div>

        {/* Hover Content Overlay */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          className="absolute inset-0 flex flex-col justify-end p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20"
        >
          <h3 className="text-white font-black text-base mb-1 line-clamp-2 drop-shadow-lg">
            {movie.title}
          </h3>

          {/* Star Rating on hover */}
          <div className="mb-2">
            <StarRating rating={rating} size={12} showNumber={false} />
          </div>

          <p className="text-gray-300 text-xs line-clamp-2 mb-3 drop-shadow-md">
            {movie.description}
          </p>

          <div className="flex items-center gap-2 text-xs text-gray-400 mb-3 flex-wrap">
            <span className="bg-white/20 px-2 py-1 rounded-full">{movie.year}</span>
            {movie.duration && <span className="bg-white/20 px-2 py-1 rounded-full">{movie.duration}m</span>}
            {movie.country && <span className="bg-white/20 px-2 py-1 rounded-full">{movie.country}</span>}
          </div>

          <div className="flex gap-2 w-full">
            <motion.button
              whileHover={{ scale: 1.1, backgroundColor: '#f40612' }}
              whileTap={{ scale: 0.95 }}
              onClick={(e) => { e.stopPropagation(); navigate(`/watch/${movie.id}`); }}
              className="flex-1 btn-primary flex items-center justify-center gap-2 text-sm"
            >
              <Play size={16} fill="currentColor" /> Play
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={(e) => { e.stopPropagation(); navigate(`/movie/${movie.id}`); }}
              className="btn-secondary p-2"
            >
              <Info size={18} />
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* Card Footer — always visible */}
      <div className="p-4 bg-[#1a1a1a] border-t border-white/10">
        <h4 className="text-white font-bold text-sm line-clamp-1 mb-2">
          {movie.title}
        </h4>
        <div className="flex items-center justify-between text-xs text-gray-400">
          <span className="text-yellow-400 font-semibold">
            ⭐ {rating.toFixed(1)}/10
          </span>
          <span>{movie.year}</span>
        </div>
      </div>
    </motion.div>
  );
}
