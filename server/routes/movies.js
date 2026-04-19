const express = require('express');
const mc = require('../controllers/movieController');
const { authenticate, authorize } = require('../middlewares/authMiddleware');
const { createMovieValidator, movieIdValidator } = require('../validators/movieValidator');
const { validateRequest } = require('../middlewares/validateMiddleware');

const router = express.Router();

// ── Public endpoints ──
router.get('/search',               mc.searchMovies);
router.get('/featured',             mc.getFeatured);
router.get('/trending',             mc.getTrending);
router.get('/top-rated',            mc.getTopRated);
router.get('/popular',              mc.getPopular);          // NEW
router.get('/new-releases',         mc.getNewReleases);
router.get('/country/:country',     mc.getByCountry);
router.get('/category/:categoryId', mc.getByCategory);
router.get('/sync-tmdb',            mc.syncFromTMDB);        // NEW — fetches fresh data from TMDB
router.get('/:id/similar',         movieIdValidator, validateRequest, mc.getSimilarMovies);
router.get('/',                     mc.listMovies);
router.get('/:id',                 movieIdValidator, validateRequest, mc.getMovieById);

// ── Authenticated ──
router.get('/continue-watching', authenticate, mc.getContinueWatching);

// ── Admin ──
router.post('/',    authenticate, authorize('admin'), createMovieValidator, validateRequest, mc.createMovie);
router.put('/:id',  authenticate, authorize('admin'), movieIdValidator, validateRequest, mc.updateMovie);
router.delete('/:id', authenticate, authorize('admin'), movieIdValidator, validateRequest, mc.deleteMovie);

module.exports = router;
