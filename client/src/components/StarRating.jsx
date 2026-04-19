import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

/**
 * StarRating — shows 5 stars filled proportionally to a 0-10 rating.
 * 
 * @param {number} rating  — 0-10 scale (IMDb-style)
 * @param {number} size    — icon size in px
 * @param {boolean} showNumber — whether to show the numeric rating
 */
export default function StarRating({ rating = 0, size = 16, showNumber = true, className = '' }) {
  const numRating = Number(rating) || 0;
  // Convert 0-10 → 0-5 for star display
  const starCount = numRating / 2;
  const fullStars = Math.floor(starCount);
  const partialFill = starCount - fullStars;
  const emptyStars = 5 - fullStars - (partialFill > 0 ? 1 : 0);

  return (
    <div className={`flex items-center gap-1.5 ${className}`}>
      {/* Full stars */}
      {Array.from({ length: fullStars }).map((_, i) => (
        <motion.div
          key={`full-${i}`}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: i * 0.05, type: 'spring', stiffness: 400 }}
        >
          <Star
            size={size}
            className="text-yellow-400"
            fill="currentColor"
            strokeWidth={0}
          />
        </motion.div>
      ))}

      {/* Partial star */}
      {partialFill > 0 && (
        <motion.div
          key="partial"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: fullStars * 0.05, type: 'spring', stiffness: 400 }}
          className="relative"
        >
          {/* Empty star background */}
          <Star
            size={size}
            className="text-gray-600"
            fill="currentColor"
            strokeWidth={0}
          />
          {/* Filled portion — clipped */}
          <div
            className="absolute inset-0 overflow-hidden"
            style={{ width: `${partialFill * 100}%` }}
          >
            <Star
              size={size}
              className="text-yellow-400"
              fill="currentColor"
              strokeWidth={0}
            />
          </div>
        </motion.div>
      )}

      {/* Empty stars */}
      {Array.from({ length: emptyStars }).map((_, i) => (
        <motion.div
          key={`empty-${i}`}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: (fullStars + 1 + i) * 0.05, type: 'spring', stiffness: 400 }}
        >
          <Star
            size={size}
            className="text-gray-600"
            fill="currentColor"
            strokeWidth={0}
          />
        </motion.div>
      ))}

      {/* Numeric rating */}
      {showNumber && (
        <motion.span
          initial={{ opacity: 0, x: -5 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="ml-1 text-yellow-400 font-bold"
          style={{ fontSize: size * 0.85 }}
        >
          {numRating.toFixed(1)}
        </motion.span>
      )}
    </div>
  );
}
