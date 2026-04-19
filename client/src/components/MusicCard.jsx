import { motion } from 'framer-motion';
import { useState, useRef } from 'react';
import { Play, Pause, Music2 } from 'lucide-react';

export default function MusicCard({ music }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [imageError, setImageError] = useState(false);
  const audioRef = useRef(null);

  const togglePlay = (e) => {
    e.stopPropagation();
    if (!music.audioUrl) return;

    if (isPlaying) {
      audioRef.current?.pause();
      setIsPlaying(false);
    } else {
      // Pause all other audio elements first
      document.querySelectorAll('audio').forEach((a) => a.pause());
      audioRef.current?.play().catch(() => {});
      setIsPlaying(true);
    }
  };

  const handleAudioEnd = () => setIsPlaying(false);

  const fallbackBg = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';

  return (
    <motion.div
      whileHover={{ scale: 1.05, y: -8 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 350, damping: 30 }}
      className="group relative w-48 shrink-0 overflow-hidden rounded-2xl shadow-xl cursor-pointer"
    >
      {/* Album Cover */}
      <div className="relative h-48 w-full overflow-hidden bg-[#1a1a1a]">
        {!imageError ? (
          <motion.img
            src={music.albumCover || music.album_cover}
            alt={music.title}
            className="h-full w-full object-cover transition-all duration-500"
            onError={() => setImageError(true)}
            animate={isPlaying ? { scale: 1.1 } : { scale: 1 }}
          />
        ) : (
          <div
            className="h-full w-full flex items-center justify-center"
            style={{ background: fallbackBg }}
          >
            <Music2 size={48} className="text-white/60" />
          </div>
        )}

        {/* Playing Animation Overlay */}
        {isPlaying && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0 bg-black/40 flex items-center justify-center"
          >
            <div className="flex items-end gap-1 h-8">
              {[1, 2, 3, 4].map((i) => (
                <motion.div
                  key={i}
                  className="w-1 bg-[#e50914] rounded-full"
                  animate={{ height: ['8px', '24px', '12px', '28px', '8px'] }}
                  transition={{
                    duration: 0.8,
                    repeat: Infinity,
                    delay: i * 0.1,
                    ease: 'easeInOut',
                  }}
                />
              ))}
            </div>
          </motion.div>
        )}

        {/* Play/Pause Button */}
        <motion.button
          whileHover={{ scale: 1.2 }}
          whileTap={{ scale: 0.9 }}
          onClick={togglePlay}
          className={`absolute bottom-3 right-3 p-3 rounded-full shadow-lg transition-all duration-300 z-10 ${
            isPlaying
              ? 'bg-[#e50914] text-white'
              : 'bg-white/90 text-black opacity-0 group-hover:opacity-100'
          }`}
        >
          {isPlaying ? <Pause size={16} fill="currentColor" /> : <Play size={16} fill="currentColor" />}
        </motion.button>

        {/* Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
      </div>

      {/* Info */}
      <div className="p-3 bg-[#1a1a1a] border-t border-white/5">
        <h4 className="text-white font-bold text-sm truncate">{music.title}</h4>
        <p className="text-gray-400 text-xs truncate mt-1">{music.artist}</p>
        <div className="flex items-center justify-between mt-2">
          <span className="text-xs text-gray-500 bg-white/5 px-2 py-0.5 rounded-full">
            {music.category}
          </span>
          {music.country && (
            <span className="text-xs text-gray-500">{music.country}</span>
          )}
        </div>
      </div>

      {/* Hidden Audio Element */}
      {music.audioUrl && (
        <audio
          ref={audioRef}
          src={music.audioUrl || music.audio_url}
          onEnded={handleAudioEnd}
          preload="none"
        />
      )}
    </motion.div>
  );
}
