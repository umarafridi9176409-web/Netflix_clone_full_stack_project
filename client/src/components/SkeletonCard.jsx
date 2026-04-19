import { motion } from 'framer-motion';

export default function SkeletonCard({ variant = 'movie' }) {
  const isMusic = variant === 'music';

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className={`${isMusic ? 'w-48' : 'w-56'} shrink-0 overflow-hidden rounded-xl bg-[#1a1a1a] shadow-lg`}
    >
      {/* Image skeleton */}
      <div className={`relative ${isMusic ? 'h-48' : 'h-80'} w-full overflow-hidden`}>
        <div className="absolute inset-0 bg-gradient-to-r from-[#1a1a1a] via-[#2a2a2a] to-[#1a1a1a] animate-pulse" />
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent"
          animate={{ x: ['-100%', '100%'] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      {/* Content skeleton */}
      <div className="p-4 space-y-3">
        <div className="h-4 w-3/4 rounded bg-[#2a2a2a] animate-pulse" />
        <div className="h-3 w-1/2 rounded bg-[#2a2a2a] animate-pulse" />
        <div className="flex justify-between">
          <div className="h-3 w-12 rounded bg-[#2a2a2a] animate-pulse" />
          <div className="h-3 w-10 rounded bg-[#2a2a2a] animate-pulse" />
        </div>
      </div>
    </motion.div>
  );
}
