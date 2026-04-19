import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Music } from 'lucide-react';
import { useRef, useState } from 'react';
import MusicCard from './MusicCard';

export default function MusicCarousel({ title, subtitle, musicItems = [] }) {
  const scrollContainerRef = useRef(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);

  const scroll = (direction) => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const scrollAmount = 260;
    container.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth',
    });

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
            className="text-2xl md:text-3xl font-black text-white mb-1 flex items-center gap-3"
          >
            <Music size={28} className="text-[#e50914]" />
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

      {/* Carousel */}
      <div className="relative">
        {/* Left Arrow */}
        {showLeftArrow && (
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            whileHover={{ scale: 1.1 }}
            onClick={() => scroll('left')}
            className="absolute left-0 top-1/3 -translate-y-1/2 z-20 p-2 rounded-full glass-effect hover:bg-white/40 transition-all group-hover:block hidden"
          >
            <ChevronLeft size={24} className="text-white" />
          </motion.button>
        )}

        {/* Scroll Container */}
        <motion.div
          ref={scrollContainerRef}
          onScroll={handleScroll}
          className="flex gap-4 overflow-x-auto pb-4 scrollbar-thin scrollbar-thumb-white/20 scrollbar-track-transparent scroll-smooth snap-x snap-mandatory"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          viewport={{ once: true }}
        >
          {musicItems.length > 0 ? (
            musicItems.map((item, index) => (
              <motion.div
                key={item.id || index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: index * 0.03 }}
                viewport={{ once: true }}
                className="snap-start"
              >
                <MusicCard music={item} />
              </motion.div>
            ))
          ) : (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-gray-400 py-8 text-center w-full"
            >
              No music available.
            </motion.p>
          )}
        </motion.div>

        {/* Right Arrow */}
        {showRightArrow && (
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            whileHover={{ scale: 1.1 }}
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
