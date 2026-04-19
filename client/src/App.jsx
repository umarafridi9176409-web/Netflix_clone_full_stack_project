import { motion } from 'framer-motion';
import { Routes, Route } from 'react-router-dom';
import Router from './routes/Router';

function App() {
  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-[#0f0f0f] via-[#0f0f0f] to-[#1a1a1a] overflow-x-hidden">
      {/* Animated background gradient */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0f0f0f] via-[#0f0f0f] to-[#1a1a1a]" />
        <div className="absolute top-0 -left-1/2 w-full h-full bg-gradient-to-r from-[#e50914]/5 to-transparent rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 -right-1/2 w-full h-full bg-gradient-to-l from-[#e50914]/5 to-transparent rounded-full blur-3xl animate-pulse" />
      </div>

      {/* Main Content */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="relative z-10"
      >
        <Routes>
          <Route path="/*" element={<Router />} />
        </Routes>
      </motion.div>
    </div>
  );
}

export default App;
