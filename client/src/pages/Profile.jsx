import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { User, LogOut, Heart, Clock, Settings } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import MovieCard from '../components/MovieCard';
import SkeletonCard from '../components/SkeletonCard';
import { history } from '../services/api';

export default function Profile() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [watchHistory, setWatchHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    async function loadHistory() {
      try {
        const response = await history.getAll();
        setWatchHistory(response.data.data || []);
      } catch (error) {
        console.error('Failed to load watch history:', error);
      } finally {
        setLoading(false);
      }
    }

    loadHistory();
  }, [user, navigate]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-[#0f0f0f] to-[#1a1a1a]">
      <div className="mx-auto max-w-7xl px-4 pb-20 pt-8 sm:px-6 lg:px-8">
        {/* Profile Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <div className="glass-effect rounded-2xl p-8 md:p-12 border border-white/10">
            <div className="flex flex-col md:flex-row items-start md:items-center gap-8">
              {/* Avatar */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="w-24 h-24 md:w-32 md:h-32 rounded-full gradient-text bg-gradient-to-br from-[#e50914] to-[#f40612] flex items-center justify-center flex-shrink-0"
              >
                <User size={80} className="text-white" />
              </motion.div>

              {/* User Info */}
              <div className="flex-1">
                <h1 className="text-3xl md:text-4xl font-black text-white mb-2">
                  {user?.email?.split('@')[0] || 'User'}
                </h1>
                <p className="text-gray-400 mb-4 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#e50914]" />
                  {user?.role === 'admin' ? 'Admin Account' : 'Premium Member'}
                </p>
                <p className="text-sm text-gray-500">
                  Member since {new Date(user?.createdAt).toLocaleDateString()}
                </p>
              </div>

              {/* Logout Button */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleLogout}
                className="flex items-center gap-2 btn-secondary"
              >
                <LogOut size={18} />
                Logout
              </motion.button>
            </div>

            {/* User Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8 pt-8 border-t border-white/10">
              <div className="text-center">
                <p className="text-2xl font-black text-[#e50914]">{watchHistory.length}</p>
                <p className="text-xs text-gray-400 mt-1">Videos Watched</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-black text-[#e50914]">0</p>
                <p className="text-xs text-gray-400 mt-1">Playlists</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-black text-[#e50914]">0</p>
                <p className="text-xs text-gray-400 mt-1">Downloads</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-black text-[#e50914]">∞</p>
                <p className="text-xs text-gray-400 mt-1">Unlimited</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Quick Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12"
        >
          <motion.button
            whileHover={{ scale: 1.05, backgroundColor: 'rgba(229, 9, 20, 0.1)' }}
            onClick={() => navigate('/favorites')}
            className="glass-effect rounded-xl p-6 text-center border border-white/10 hover:border-[#e50914]/50 transition"
          >
            <Heart className="mx-auto mb-2 text-[#e50914]" size={28} />
            <p className="font-semibold text-white">My Favorites</p>
            <p className="text-xs text-gray-400 mt-1">Saved movies</p>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05, backgroundColor: 'rgba(229, 9, 20, 0.1)' }}
            onClick={() => navigate('/')}
            className="glass-effect rounded-xl p-6 text-center border border-white/10 hover:border-[#e50914]/50 transition"
          >
            <Clock className="mx-auto mb-2 text-[#e50914]" size={28} />
            <p className="font-semibold text-white">Continue Watching</p>
            <p className="text-xs text-gray-400 mt-1">{watchHistory.length} in progress</p>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05, backgroundColor: 'rgba(229, 9, 20, 0.1)' }}
            className="glass-effect rounded-xl p-6 text-center border border-white/10 hover:border-[#e50914]/50 transition"
          >
            <Settings className="mx-auto mb-2 text-[#e50914]" size={28} />
            <p className="font-semibold text-white">Settings</p>
            <p className="text-xs text-gray-400 mt-1">Account preferences</p>
          </motion.button>
        </motion.div>

        {/* Continue Watching Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h2 className="text-2xl md:text-3xl font-black text-white mb-6 flex items-center gap-2">
            <Clock size={28} className="text-[#e50914]" />
            Continue Watching
          </h2>

          {loading && (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {Array.from({ length: 8 }).map((_, i) => (
                <SkeletonCard key={i} />
              ))}
            </div>
          )}

          {!loading && watchHistory.length > 0 && (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {watchHistory.slice(0, 8).map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.02 }}
                >
                  <MovieCard movie={item.Movie} />
                </motion.div>
              ))}
            </div>
          )}

          {!loading && watchHistory.length === 0 && (
            <div className="text-center py-12">
              <Clock size={48} className="mx-auto mb-4 text-gray-600" />
              <p className="text-gray-400">No watch history yet. Start watching!</p>
            </div>
          )}
        </motion.div>
      </div>
    </main>
  );
}
