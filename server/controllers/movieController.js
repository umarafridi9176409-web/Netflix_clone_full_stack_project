const { Op } = require('sequelize');
const { Movie, Category, Favorite, History } = require('../models');
const { sendResponse } = require('../utils/response');
const tmdb = require('../services/tmdbService');

// ─── List movies with filtering & pagination ────────────────────
async function listMovies(req, res, next) {
  try {
    const { categoryId, year, rating, search, country, page = 1, limit = 12, sortBy = 'popularity', order = 'DESC' } = req.query;
    console.log('[Movies] list:', { categoryId, year, rating, search, country, page, limit });

    const where = {};
    if (categoryId) where.categoryId = Number(categoryId);
    if (year) where.year = Number(year);
    if (rating) where.rating = { [Op.gte]: Number(rating) };
    if (country) where.country = { [Op.like]: `%${country}%` };
    if (search) {
      where[Op.or] = [
        { title: { [Op.like]: `%${search}%` } },
        { description: { [Op.like]: `%${search}%` } },
      ];
    }

    const movies = await Movie.findAndCountAll({
      where,
      include: [{ model: Category, as: 'category', attributes: ['id', 'name'] }],
      order: [[sortBy, order]],
      limit: Number(limit),
      offset: (Number(page) - 1) * Number(limit),
      distinct: true,
    });

    console.log(`[Movies] Found ${movies.count}`);
    sendResponse(res, { total: movies.count, page: Number(page), limit: Number(limit), totalPages: Math.ceil(movies.count / limit), items: movies.rows });
  } catch (error) {
    console.error('[Movies] list error:', error.message);
    next(error);
  }
}

// ─── Get by ID ──────────────────────────────────────────────────
async function getMovieById(req, res, next) {
  try {
    const movie = await Movie.findByPk(req.params.id, {
      include: [{ model: Category, as: 'category', attributes: ['id', 'name'] }],
    });
    if (!movie) return res.status(404).json({ success: false, message: 'Movie not found' });
    sendResponse(res, movie);
  } catch (error) { next(error); }
}

// ─── Trending ───────────────────────────────────────────────────
async function getTrending(req, res, next) {
  try {
    const { limit = 10 } = req.query;
    const trending = await Movie.findAll({
      where: { trending: true },
      include: [{ model: Category, as: 'category', attributes: ['id', 'name'] }],
      order: [['popularity', 'DESC']],
      limit: Number(limit),
    });
    console.log(`[Movies] ${trending.length} trending`);
    sendResponse(res, trending);
  } catch (error) { next(error); }
}

// ─── Featured/Hero ──────────────────────────────────────────────
async function getFeatured(req, res, next) {
  try {
    const featured = await Movie.findAll({
      where: { featured: true },
      include: [{ model: Category, as: 'category', attributes: ['id', 'name'] }],
      order: [['popularity', 'DESC']],
      limit: 5,
    });
    console.log(`[Movies] ${featured.length} featured`);
    sendResponse(res, featured);
  } catch (error) { next(error); }
}

// ─── Top Rated ──────────────────────────────────────────────────
async function getTopRated(req, res, next) {
  try {
    const { limit = 10 } = req.query;
    const top = await Movie.findAll({
      include: [{ model: Category, as: 'category', attributes: ['id', 'name'] }],
      order: [['rating', 'DESC']],
      limit: Number(limit),
    });
    sendResponse(res, top);
  } catch (error) { next(error); }
}

// ─── New Releases ───────────────────────────────────────────────
async function getNewReleases(req, res, next) {
  try {
    const { limit = 10 } = req.query;
    const releases = await Movie.findAll({
      include: [{ model: Category, as: 'category', attributes: ['id', 'name'] }],
      order: [['year', 'DESC'], ['popularity', 'DESC']],
      limit: Number(limit),
    });
    sendResponse(res, releases);
  } catch (error) { next(error); }
}

// ─── Popular (alias for listMovies sorted by popularity) ────────
async function getPopular(req, res, next) {
  try {
    const { limit = 20 } = req.query;
    const popular = await Movie.findAll({
      include: [{ model: Category, as: 'category', attributes: ['id', 'name'] }],
      order: [['popularity', 'DESC']],
      limit: Number(limit),
    });
    console.log(`[Movies] ${popular.length} popular`);
    sendResponse(res, popular);
  } catch (error) { next(error); }
}

// ─── By Country ─────────────────────────────────────────────────
async function getByCountry(req, res, next) {
  try {
    const { country } = req.params;
    const { limit = 10 } = req.query;
    const movies = await Movie.findAll({
      where: { country: { [Op.like]: `%${country}%` } },
      include: [{ model: Category, as: 'category', attributes: ['id', 'name'] }],
      order: [['popularity', 'DESC']],
      limit: Number(limit),
    });
    console.log(`[Movies] ${movies.length} for ${country}`);
    sendResponse(res, movies);
  } catch (error) { next(error); }
}

// ─── Continue Watching ──────────────────────────────────────────
async function getContinueWatching(req, res, next) {
  try {
    if (!req.user) return res.status(401).json({ success: false, message: 'Unauthorized' });
    const history = await History.findAll({
      where: { userId: req.user.id, progress: { [Op.lt]: 100 } },
      include: [{ model: Movie, attributes: { exclude: ['videoUrl'] }, include: [{ model: Category, as: 'category', attributes: ['id', 'name'] }] }],
      order: [['lastWatched', 'DESC']],
      limit: 12,
    });
    sendResponse(res, history);
  } catch (error) { next(error); }
}

// ─── Search ─────────────────────────────────────────────────────
async function searchMovies(req, res, next) {
  try {
    const { q, categoryId, year, minRating, page = 1, limit = 10 } = req.query;
    if (!q || q.trim().length < 2) return res.status(400).json({ success: false, message: 'Query must be ≥ 2 chars' });

    const where = {
      [Op.or]: [
        { title: { [Op.like]: `%${q}%` } },
        { description: { [Op.like]: `%${q}%` } },
      ],
    };
    if (categoryId) where.categoryId = Number(categoryId);
    if (year) where.year = Number(year);
    if (minRating) where.rating = { [Op.gte]: Number(minRating) };

    const movies = await Movie.findAndCountAll({
      where,
      include: [{ model: Category, as: 'category', attributes: ['id', 'name'] }],
      order: [['popularity', 'DESC']],
      limit: Number(limit),
      offset: (Number(page) - 1) * Number(limit),
      distinct: true,
    });
    sendResponse(res, { total: movies.count, page: Number(page), limit: Number(limit), totalPages: Math.ceil(movies.count / limit), items: movies.rows });
  } catch (error) { next(error); }
}

// ─── By Category ────────────────────────────────────────────────
async function getByCategory(req, res, next) {
  try {
    const { categoryId } = req.params;
    const { page = 1, limit = 12 } = req.query;
    const category = await Category.findByPk(categoryId);
    if (!category) return res.status(404).json({ success: false, message: 'Category not found' });

    const movies = await Movie.findAndCountAll({
      where: { categoryId: Number(categoryId) },
      include: [{ model: Category, as: 'category', attributes: ['id', 'name'] }],
      order: [['popularity', 'DESC']],
      limit: Number(limit),
      offset: (Number(page) - 1) * Number(limit),
      distinct: true,
    });
    sendResponse(res, { category: category.toJSON(), total: movies.count, page: Number(page), limit: Number(limit), totalPages: Math.ceil(movies.count / limit), items: movies.rows });
  } catch (error) { next(error); }
}

// ─── Similar ────────────────────────────────────────────────────
async function getSimilarMovies(req, res, next) {
  try {
    const movie = await Movie.findByPk(req.params.id);
    if (!movie) return res.status(404).json({ success: false, message: 'Movie not found' });

    const similar = await Movie.findAll({
      where: { id: { [Op.ne]: movie.id }, [Op.or]: [{ categoryId: movie.categoryId }, { country: movie.country }] },
      include: [{ model: Category, as: 'category', attributes: ['id', 'name'] }],
      order: [['popularity', 'DESC']],
      limit: Number(req.query.limit || 6),
    });
    sendResponse(res, similar);
  } catch (error) { next(error); }
}

// ─── TMDB Sync — fetch fresh data from TMDB and upsert ─────────
async function syncFromTMDB(req, res, next) {
  try {
    if (!tmdb.hasApiKey()) {
      return res.status(400).json({ success: false, message: 'TMDB_API_KEY is not configured in .env' });
    }

    console.log('[TMDB Sync] Starting...');
    const categories = await Category.findAll();
    const catMap = categories.reduce((m, c) => ({ ...m, [c.name]: c.id }), {});

    // Fetch 3 pages for each endpoint
    const pages = [1, 2];
    const [trending, popular, topRated] = await Promise.all([
      Promise.all(pages.map(p => tmdb.fetchTrendingMovies(p))).then(r => r.flat()),
      Promise.all(pages.map(p => tmdb.fetchPopularMovies(p))).then(r => r.flat()),
      Promise.all(pages.map(p => tmdb.fetchTopRatedMovies(p))).then(r => r.flat()),
    ]);

    const seen = new Set();
    const all = [];
    for (const item of [...trending, ...popular, ...topRated]) {
      if (!seen.has(item.id) && item.poster_path) {
        seen.add(item.id);
        all.push(item);
      }
    }

    const trendingIds = new Set(trending.slice(0, 15).map(t => t.id));
    let created = 0, updated = 0;

    for (const raw of all) {
      const n = tmdb.normalizeMovie(raw);
      const catName = n.categoryName || 'Action';
      const catId = catMap[catName] || catMap['Action'] || 1;

      const [movie, wasCreated] = await Movie.findOrCreate({
        where: { tmdbId: raw.id },
        defaults: {
          ...n,
          categoryId: catId,
          trending: trendingIds.has(raw.id),
          featured: trendingIds.has(raw.id) && raw.vote_average >= 7.5,
        },
      });

      if (!wasCreated) {
        // Update existing movie with fresh data
        await movie.update({
          title: n.title,
          description: n.description,
          thumbnail: n.thumbnail,
          banner: n.banner,
          rating: n.rating,
          year: n.year,
          popularity: n.popularity,
          trending: trendingIds.has(raw.id),
          featured: trendingIds.has(raw.id) && raw.vote_average >= 7.5,
        });
        updated++;
      } else {
        created++;
      }
    }

    console.log(`[TMDB Sync] Done: ${created} created, ${updated} updated`);
    sendResponse(res, { created, updated, total: all.length }, 'TMDB sync complete');
  } catch (error) {
    console.error('[TMDB Sync] Error:', error.message);
    next(error);
  }
}

// ─── CRUD (Admin) ───────────────────────────────────────────────
async function createMovie(req, res, next) {
  try {
    if (req.user.role !== 'admin') return res.status(403).json({ success: false, message: 'Admin access required' });
    const movie = await Movie.create(req.body);
    sendResponse(res, movie, 'Movie created', 201);
  } catch (error) { next(error); }
}

async function updateMovie(req, res, next) {
  try {
    if (req.user.role !== 'admin') return res.status(403).json({ success: false, message: 'Admin access required' });
    const movie = await Movie.findByPk(req.params.id);
    if (!movie) return res.status(404).json({ success: false, message: 'Movie not found' });
    await movie.update(req.body);
    sendResponse(res, movie, 'Movie updated');
  } catch (error) { next(error); }
}

async function deleteMovie(req, res, next) {
  try {
    if (req.user.role !== 'admin') return res.status(403).json({ success: false, message: 'Admin access required' });
    const movie = await Movie.findByPk(req.params.id);
    if (!movie) return res.status(404).json({ success: false, message: 'Movie not found' });
    await movie.destroy();
    sendResponse(res, null, 'Movie deleted');
  } catch (error) { next(error); }
}

module.exports = {
  listMovies, getMovieById, getTrending, getFeatured, getTopRated,
  getNewReleases, getPopular, getByCountry, getContinueWatching,
  searchMovies, getByCategory, getSimilarMovies, syncFromTMDB,
  createMovie, updateMovie, deleteMovie,
};
