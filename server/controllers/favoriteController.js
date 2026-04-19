const { Favorite, Movie, Category } = require('../models');
const { sendResponse } = require('../utils/response');

// Add movie to favorites
async function addFavorite(req, res, next) {
  try {
    const { movieId } = req.body;
    
    if (!movieId) {
      return res.status(400).json({ success: false, message: 'Movie ID is required' });
    }

    const movie = await Movie.findByPk(movieId);
    if (!movie) {
      return res.status(404).json({ success: false, message: 'Movie not found' });
    }

    const existing = await Favorite.findOne({
      where: { userId: req.user.id, movieId }
    });

    if (existing) {
      return res.status(400).json({ success: false, message: 'Already in favorites' });
    }

    const favorite = await Favorite.create({
      userId: req.user.id,
      movieId
    });

    sendResponse(res, favorite, 'Added to My List', 201);
  } catch (error) {
    next(error);
  }
}

// Remove movie from favorites
async function removeFavorite(req, res, next) {
  try {
    const { movieId } = req.params;
    
    const favorite = await Favorite.findOne({
      where: { userId: req.user.id, movieId }
    });

    if (!favorite) {
      return res.status(404).json({ success: false, message: 'Favorite not found' });
    }

    await favorite.destroy();
    res.json({ success: true, message: 'Removed from My List' });
  } catch (error) {
    next(error);
  }
}

// Get all favorites for user with pagination
async function getFavorites(req, res, next) {
  try {
    const { page = 1, limit = 12, sortBy = 'createdAt', order = 'DESC' } = req.query;

    const favorites = await Favorite.findAndCountAll({
      where: { userId: req.user.id },
      include: [
        { 
          model: Movie, 
          include: [{ model: Category, as: 'category', attributes: ['id', 'name'] }]
        }
      ],
      order: [[sortBy, order]],
      limit: Number(limit),
      offset: (Number(page) - 1) * Number(limit),
      distinct: true,
    });

    sendResponse(res, {
      total: favorites.count,
      page: Number(page),
      limit: Number(limit),
      totalPages: Math.ceil(favorites.count / limit),
      items: favorites.rows,
    });
  } catch (error) {
    next(error);
  }
}

// Check if movie is favorited
async function isFavorited(req, res, next) {
  try {
    const { movieId } = req.params;
    
    const favorite = await Favorite.findOne({
      where: { userId: req.user.id, movieId }
    });

    sendResponse(res, { isFavorited: !!favorite });
  } catch (error) {
    next(error);
  }
}

// Get favorite count for user
async function getFavoriteCount(req, res, next) {
  try {
    const count = await Favorite.count({
      where: { userId: req.user.id }
    });

    sendResponse(res, { count });
  } catch (error) {
    next(error);
  }
}

module.exports = { 
  addFavorite, 
  removeFavorite, 
  getFavorites,
  isFavorited,
  getFavoriteCount
};
