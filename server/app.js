const express = require('express');
const cors = require('cors');
const { json, urlencoded } = require('express');
const authRoutes = require('./routes/auth');
const movieRoutes = require('./routes/movies');
const categoryRoutes = require('./routes/categories');
const favoriteRoutes = require('./routes/favorites');
const historyRoutes = require('./routes/history');
const userRoutes = require('./routes/users');
const musicRoutes = require('./routes/music');
const { errorHandler } = require('./middlewares/errorMiddleware');
const { Movie, Music, Category } = require('./models');

const app = express();

app.use(cors({ origin: true, credentials: true }));
app.use(json());
app.use(urlencoded({ extended: true }));

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/movies', movieRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/favorites', favoriteRoutes);
app.use('/api/history', historyRoutes);
app.use('/api/users', userRoutes);
app.use('/api/music', musicRoutes);

// Combined trending endpoint (movies + music)
app.get('/api/trending', async (req, res) => {
  try {
    const { limit = 10 } = req.query;
    console.log('[Trending] Combined trending endpoint called');

    const [trendingMovies, featuredMusic] = await Promise.all([
      Movie.findAll({
        where: { trending: true },
        include: [{ model: Category, as: 'category', attributes: ['id', 'name'] }],
        order: [['popularity', 'DESC']],
        limit: Number(limit),
      }),
      Music.findAll({
        where: { featured: true },
        order: [['title', 'ASC']],
        limit: 6,
      }),
    ]);

    console.log(`[Trending] Found ${trendingMovies.length} movies, ${featuredMusic.length} music`);

    res.json({
      success: true,
      message: 'Success',
      data: {
        movies: trendingMovies,
        music: featuredMusic,
      },
    });
  } catch (error) {
    console.error('[Trending] Error:', error.message);
    res.status(500).json({ success: false, message: error.message });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Netflix clone API is running' });
});

app.use(errorHandler);

module.exports = app;
