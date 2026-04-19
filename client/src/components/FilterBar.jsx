import { motion } from 'framer-motion';
import { ChevronDown, X } from 'lucide-react';
import { useState } from 'react';

export default function FilterBar({ onFilterChange, categories = [] }) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedYear, setSelectedYear] = useState('all');
  const [selectedRating, setSelectedRating] = useState('all');

  const years = Array.from({ length: 10 }, (_, i) => new Date().getFullYear() - i);
  const ratings = ['8+', '7+', '6+', 'All'];

  const handleFilterChange = () => {
    onFilterChange({
      category: selectedCategory,
      year: selectedYear,
      rating: selectedRating,
    });
  };

  const handleReset = () => {
    setSelectedCategory('all');
    setSelectedYear('all');
    setSelectedRating('all');
    onFilterChange({ category: 'all', year: 'all', rating: 'all' });
  };

  const hasActiveFilters =
    selectedCategory !== 'all' || selectedYear !== 'all' || selectedRating !== 'all';

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="mb-8 flex gap-3 flex-wrap"
    >
      {/* Category Filter */}
      <motion.div whileHover={{ scale: 1.02 }} className="relative">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center gap-2 rounded-lg glass-effect px-4 py-2 hover:bg-white/20 transition"
        >
          <span className="text-sm font-medium text-white">
            {selectedCategory === 'all'
              ? 'All Categories'
              : categories.find((c) => c.id === parseInt(selectedCategory))?.name || 'Category'}
          </span>
          <ChevronDown size={16} className={`transition ${isOpen ? 'rotate-180' : ''}`} />
        </button>

        {/* Dropdown */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute top-full left-0 mt-2 w-48 rounded-lg glass-effect border border-white/10 z-50 max-h-60 overflow-y-auto"
          >
            <button
              onClick={() => {
                setSelectedCategory('all');
                setIsOpen(false);
              }}
              className="w-full px-4 py-2 text-left text-sm text-white hover:bg-white/10 transition first:rounded-t-lg"
            >
              All Categories
            </button>
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => {
                  setSelectedCategory(category.id.toString());
                  setIsOpen(false);
                }}
                className={`w-full px-4 py-2 text-left text-sm transition ${
                  selectedCategory === category.id.toString()
                    ? 'bg-[#e50914]/50 text-white'
                    : 'text-gray-300 hover:bg-white/10'
                }`}
              >
                {category.name}
              </button>
            ))}
          </motion.div>
        )}
      </motion.div>

      {/* Year Filter */}
      <select
        value={selectedYear}
        onChange={(e) => setSelectedYear(e.target.value)}
        className="rounded-lg glass-effect px-4 py-2 text-sm font-medium text-white bg-transparent border border-white/10 hover:border-white/30 transition cursor-pointer focus:outline-none focus:border-[#e50914]/50"
      >
        <option value="all">All Years</option>
        {years.map((year) => (
          <option key={year} value={year} className="bg-[#1a1a1a]">
            {year}
          </option>
        ))}
      </select>

      {/* Rating Filter */}
      <select
        value={selectedRating}
        onChange={(e) => setSelectedRating(e.target.value)}
        className="rounded-lg glass-effect px-4 py-2 text-sm font-medium text-white bg-transparent border border-white/10 hover:border-white/30 transition cursor-pointer focus:outline-none focus:border-[#e50914]/50"
      >
        <option value="all" className="bg-[#1a1a1a]">
          All Ratings
        </option>
        {ratings.map((rating) => (
          <option key={rating} value={rating} className="bg-[#1a1a1a]">
            Rating: {rating}
          </option>
        ))}
      </select>

      {/* Apply & Reset Buttons */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={handleFilterChange}
        className="btn-primary text-sm px-4 py-2"
      >
        Apply Filters
      </motion.button>

      {hasActiveFilters && (
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleReset}
          className="btn-secondary text-sm px-4 py-2 flex items-center gap-2"
        >
          <X size={16} />
          Reset
        </motion.button>
      )}
    </motion.div>
  );
}
