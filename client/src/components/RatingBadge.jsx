import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

/**
 * IMDb-style rating badge with gold background and star icon.
 */
export default function RatingBadge({ rating, size = 'md', className = '' }) {
  const numRating = Number(rating) || 0;
  if (numRating <= 0) return null;

  const sizes = {
    sm: { badge: 'px-2 py-0.5 text-xs gap-1', icon: 10 },
    md: { badge: 'px-3 py-1 text-sm gap-1.5', icon: 14 },
    lg: { badge: 'px-4 py-1.5 text-base gap-2', icon: 18 },
  };
  const s = sizes[size] || sizes.md;

  // Color based on rating
  const getBgColor = (r) => {
    if (r >= 8) return 'from-yellow-400 to-amber-500';
    if (r >= 7) return 'from-yellow-500 to-orange-500';
    if (r >= 5) return 'from-orange-400 to-orange-600';
    return 'from-red-400 to-red-600';
  };

  return (
    <motion.div
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 500, damping: 25 }}
      className={`inline-flex items-center rounded-md bg-gradient-to-r ${getBgColor(numRating)} font-bold text-black shadow-lg ${s.badge} ${className}`}
    >
      <Star size={s.icon} fill="currentColor" strokeWidth={0} />
      <span>{numRating.toFixed(1)}</span>
      <span className="opacity-60 font-normal">/10</span>
    </motion.div>
  );
}
