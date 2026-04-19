import { motion } from 'framer-motion';
import { Search, X } from 'lucide-react';
import { useState } from 'react';

export default function SearchBar({ value, onChange }) {
  const [isFocused, setIsFocused] = useState(false);

  const handleClear = () => {
    onChange({ target: { value: '' } });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="mb-8 max-w-2xl mx-auto"
    >
      <motion.div
        animate={{
          boxShadow: isFocused
            ? '0 0 30px rgba(229, 9, 20, 0.3)'
            : '0 0 15px rgba(229, 9, 20, 0.1)',
        }}
        className="relative"
      >
        <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5 pointer-events-none" />

        <input
          type="search"
          value={value}
          onChange={onChange}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder="Search movies, genres, or shows..."
          className="w-full rounded-full border border-white/20 bg-gradient-to-r from-black/60 to-black/40 px-6 pl-12 pr-12 py-4 text-white placeholder:text-gray-500 outline-none transition-all duration-300 focus:border-[#e50914]/50 focus:bg-gradient-to-r focus:from-black/80 focus:to-black/60 backdrop-blur-sm"
        />

        {/* Clear Button */}
        {value && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleClear}
            className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-colors p-1 rounded-full hover:bg-white/10"
          >
            <X className="w-5 h-5" />
          </motion.button>
        )}
      </motion.div>

      {/* Search Hint */}
      {isFocused && (
        <motion.div
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-2 text-xs text-gray-400 text-center"
        >
          Press Enter to search or type to filter results
        </motion.div>
      )}
    </motion.div>
  );
}
