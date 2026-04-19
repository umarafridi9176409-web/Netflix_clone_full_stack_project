const express = require('express');
const { addFavorite, removeFavorite, getFavorites, isFavorited, getFavoriteCount } = require('../controllers/favoriteController');
const { authenticate } = require('../middlewares/authMiddleware');

const router = express.Router();

router.use(authenticate);

// Favorite operations
router.get('/', getFavorites);
router.get('/count', getFavoriteCount);
router.get('/:movieId/status', isFavorited);
router.post('/', addFavorite);
router.delete('/:movieId', removeFavorite);

module.exports = router;
