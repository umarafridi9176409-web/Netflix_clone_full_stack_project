import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { Play, Info, Volume2, VolumeX, ChevronLeft, ChevronRight } from 'lucide-react';
import RatingBadge from './RatingBadge';

export default function HeroBanner({ movies = [] }) {
  const navigate = useNavigate();
  const [current, setCurrent] = useState(0);
  const [isMuted, setIsMuted] = useState(true);
  const [autoplay, setAutoplay] = useState(true);

  const movie = movies[current] || null;

  // Autoplay carousel
  useEffect(() => {
    if (!autoplay || movies.length === 0) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % movies.length);
    }, 8000);
    return () => clearInterval(timer);
  }, [autoplay, movies.length]);

  if (!movie || movies.length === 0) {
    return (
      <div className="w-full h-96 md:h-[600px] bg-gradient-to-r from-[#1a1a1a] via-[#2a2a2a] to-[#1a1a1a] rounded-xl animate-pulse" />
    );
  }

  const handleNext = () => {
    setCurrent((prev) => (prev + 1) % movies.length);
    setAutoplay(false);
  };

  const handlePrev = () => {
    setCurrent((prev) => (prev - 1 + movies.length) % movies.length);
    setAutoplay(false);
  };

  return (
    <motion.section
      className="relative w-full mb-10 min-h-[500px] md:min-h-[600px] overflow-hidden rounded-xl shadow-2xl"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 1.02 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0"
        >
          {/* Background Image with Ken Burns Effect */}
          <motion.div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${movie.banner || movie.thumbnail})` }}
            initial={{ scale: 1 }}
            animate={{ scale: 1.05 }}
            transition={{ duration: 8, ease: 'easeInOut' }}
          />

          {/* Dark Gradient Overlays */}
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
          <div className="absolute inset-0 bg-black/20" />
        </motion.div>
      </AnimatePresence>

      {/* Content */}
      <div className="relative h-full flex flex-col justify-center items-start p-6 md:p-8 lg:p-12 max-w-3xl">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="flex items-center gap-3 mb-4 flex-wrap"
        >
          {movie.trending && (
            <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-[#e50914] to-[#f40612] px-4 py-1 text-xs font-bold uppercase tracking-widest text-white">
              🔥 Trending
            </span>
          )}
          {movie.rating && Number(movie.rating) > 0 && (
            <RatingBadge rating={movie.rating} size="md" />
          )}
          {movie.year && (
            <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white/80">
              {movie.year}
            </span>
          )}
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white mb-3 md:mb-4 leading-tight drop-shadow-lg"
        >
          {movie.title}
        </motion.h1>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="text-sm md:text-base lg:text-lg text-gray-300 mb-6 line-clamp-3 max-w-2xl drop-shadow-md leading-relaxed"
        >
          {movie.description}
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="flex flex-wrap gap-3 md:gap-4 w-full md:w-auto"
        >
          <motion.button
            whileHover={{ scale: 1.05, backgroundColor: '#f40612' }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate(`/watch/${movie.id}`)}
            className="btn-primary flex-1 md:flex-none"
          >
            <Play size={20} fill="currentColor" />
            <span className="hidden sm:inline">Play</span>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.2)' }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate(`/movie/${movie.id}`)}
            className="btn-secondary flex-1 md:flex-none"
          >
            <Info size={20} />
            <span className="hidden sm:inline">More Info</span>
          </motion.button>
        </motion.div>
      </div>

      {/* Carousel Controls - Bottom Right */}
      <div className="absolute bottom-6 md:bottom-8 right-6 md:right-8 flex gap-2 z-20">
        {/* Previous Button */}
        <motion.button
          whileHover={{ scale: 1.1, backgroundColor: 'rgba(255,255,255,0.3)' }}
          whileTap={{ scale: 0.95 }}
          onClick={handlePrev}
          className="p-2 md:p-3 rounded-full glass-effect hover:bg-white/30 transition"
          title="Previous"
        >
          <ChevronLeft size={20} className="text-white" />
        </motion.button>

        {/* Next Button */}
        <motion.button
          whileHover={{ scale: 1.1, backgroundColor: 'rgba(255,255,255,0.3)' }}
          whileTap={{ scale: 0.95 }}
          onClick={handleNext}
          className="p-2 md:p-3 rounded-full glass-effect hover:bg-white/30 transition"
          title="Next"
        >
          <ChevronRight size={20} className="text-white" />
        </motion.button>

        {/* Mute Button */}
        <motion.button
          whileHover={{ scale: 1.1, backgroundColor: 'rgba(255,255,255,0.3)' }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsMuted(!isMuted)}
          className="p-2 md:p-3 rounded-full glass-effect hover:bg-white/30 transition"
          title={isMuted ? 'Unmute' : 'Mute'}
        >
          {isMuted ? <VolumeX size={20} className="text-white" /> : <Volume2 size={20} className="text-white" />}
        </motion.button>
      </div>

      {/* Carousel Indicators - Bottom Center */}
      <div className="absolute bottom-6 md:bottom-8 left-1/2 transform -translate-x-1/2 flex gap-2 z-20">
        {movies.slice(0, 5).map((_, index) => (
          <motion.button
            key={index}
            onClick={() => {
              setCurrent(index);
              setAutoplay(false);
            }}
            className={`rounded-full backdrop-blur transition-all duration-300 ${
              index === current % movies.length 
                ? 'bg-[#e50914] w-8 h-2' 
                : 'bg-white/40 w-2 h-2 hover:bg-white/60'
            }`}
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.95 }}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Mute Indicator */}
      {isMuted && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="absolute top-6 md:top-8 right-6 md:right-8 text-white text-xs md:text-sm flex items-center gap-2 z-20 glass-effect px-3 py-2 rounded-lg"
        >
          <VolumeX size={16} />
          <span className="hidden sm:inline">Muted</span>
        </motion.div>
      )}
    </motion.section>
  );
}
