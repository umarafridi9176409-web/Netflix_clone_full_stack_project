import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useRef, useState } from 'react';
import MovieCard from './MovieCard';

export default function MovieCarousel({ title, movies, subtitle }) {
  const scrollContainerRef = useRef(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);

  const scroll = (direction) => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const scrollAmount = 300;
    if (direction === 'left') {
      container.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    } else {
      container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }

    // Update arrow visibility
    setTimeout(() => {
      setShowLeftArrow(container.scrollLeft > 0);
      setShowRightArrow(
        container.scrollLeft < container.scrollWidth - container.clientWidth - 10
      );
    }, 100);
  };

  const handleScroll = () => {
    const container = scrollContainerRef.current;
    if (!container) return;

    setShowLeftArrow(container.scrollLeft > 0);
    setShowRightArrow(
      container.scrollLeft < container.scrollWidth - container.clientWidth - 10
    );
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true, margin: '-100px' }}
      className="mb-12 px-4 md:px-6 lg:px-8 group relative"
    >
      {/* Header */}
      <div className="mb-6 flex items-end justify-between">
        <div className="flex-1">
          <motion.h2
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
            className="text-2xl md:text-3xl font-black text-white mb-1"
          >
            {title}
          </motion.h2>
          {subtitle && (
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: 0.1 }}
              className="text-sm md:text-base text-gray-400"
            >
              {subtitle}
            </motion.p>
          )}
        </div>
      </div>

      {/* Carousel Container */}
      <div className="relative">
        {/* Left Arrow */}
        {showLeftArrow && (
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            whileHover={{ scale: 1.1, left: -10 }}
            onClick={() => scroll('left')}
            className="absolute left-0 top-1/3 -translate-y-1/2 z-20 p-2 rounded-full glass-effect hover:bg-white/40 transition-all group-hover:block hidden"
          >
            <ChevronLeft size={24} className="text-white" />
          </motion.button>
        )}

        {/* Carousel */}
        <motion.div
          ref={scrollContainerRef}
          onScroll={handleScroll}
          className="flex gap-4 overflow-x-auto pb-4 scrollbar-thin scrollbar-thumb-white/20 scrollbar-track-transparent scroll-smooth snap-x snap-mandatory"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          viewport={{ once: true }}
        >
          {movies && movies.length > 0 ? (
            movies.map((movie, index) => (
              <motion.div
                key={movie.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: index * 0.02 }}
                viewport={{ once: true }}
                className="snap-start"
              >
                <MovieCard movie={movie} />
              </motion.div>
            ))
          ) : (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-gray-400 py-8 text-center w-full"
            >
              No movies available.
            </motion.p>
          )}
        </motion.div>

        {/* Right Arrow */}
        {showRightArrow && (
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            whileHover={{ scale: 1.1, right: -10 }}
            onClick={() => scroll('right')}
            className="absolute right-0 top-1/3 -translate-y-1/2 z-20 p-2 rounded-full glass-effect hover:bg-white/40 transition-all group-hover:block hidden"
          >
            <ChevronRight size={24} className="text-white" />
          </motion.button>
        )}
      </div>

      {/* Gradient Fade Right */}
      <div className="absolute top-0 right-0 w-20 h-full bg-gradient-to-l from-[#0f0f0f] to-transparent pointer-events-none" />
    </motion.section>
  );
}
