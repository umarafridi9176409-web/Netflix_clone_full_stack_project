const { History, Movie, Category } = require('../models');
const { sendResponse } = require('../utils/response');

// Save or update watch progress
async function saveHistory(req, res, next) {
  try {
    const { movieId, progress, watchedDuration } = req.body;

    if (!movieId) {
      return res.status(400).json({ success: false, message: 'Movie ID is required' });
    }

    if (progress === undefined || progress === null) {
      return res.status(400).json({ success: false, message: 'Progress is required' });
    }

    const movie = await Movie.findByPk(movieId);
    if (!movie) {
      return res.status(404).json({ success: false, message: 'Movie not found' });
    }

    const [entry, created] = await History.findOrCreate({
      where: { userId: req.user.id, movieId },
      defaults: { 
        userId: req.user.id, 
        movieId, 
        progress: Math.min(Number(progress), 100),
        watchedDuration: watchedDuration || 0,
        lastWatched: new Date()
      },
    });

    if (!created) {
      entry.progress = Math.min(Number(progress), 100);
      entry.watchedDuration = watchedDuration || entry.watchedDuration;
      entry.lastWatched = new Date();
      await entry.save();
    }

    sendResponse(res, entry, 'Watch progress saved', 201);
  } catch (error) {
    next(error);
  }
}

// Get watch history with pagination
async function getHistory(req, res, next) {
  try {
    const { page = 1, limit = 12, sortBy = 'lastWatched', order = 'DESC' } = req.query;

    const history = await History.findAndCountAll({
      where: { userId: req.user.id },
      include: [
        { 
          model: Movie,
          attributes: { exclude: ['videoUrl'] },
          include: [{ model: Category, as: 'category', attributes: ['id', 'name'] }]
        }
      ],
      order: [[sortBy, order]],
      limit: Number(limit),
      offset: (Number(page) - 1) * Number(limit),
      distinct: true,
    });

    sendResponse(res, {
      total: history.count,
      page: Number(page),
      limit: Number(limit),
      totalPages: Math.ceil(history.count / limit),
      items: history.rows,
    });
  } catch (error) {
    next(error);
  }
}

// Get continue watching (incomplete videos)
async function getContinueWatching(req, res, next) {
  try {
    const { limit = 10 } = req.query;

    const continueWatching = await History.findAll({
      where: { 
        userId: req.user.id,
        progress: { [require('sequelize').Op.lt]: 100 }
      },
      include: [
        { 
          model: Movie,
          attributes: { exclude: ['videoUrl'] },
          include: [{ model: Category, as: 'category', attributes: ['id', 'name'] }]
        }
      ],
      order: [['lastWatched', 'DESC']],
      limit: Number(limit),
    });

    sendResponse(res, continueWatching);
  } catch (error) {
    next(error);
  }
}

// Get single movie history (progress)
async function getMovieProgress(req, res, next) {
  try {
    const { movieId } = req.params;

    const history = await History.findOne({
      where: { userId: req.user.id, movieId }
    });

    if (!history) {
      return sendResponse(res, { progress: 0, watchedDuration: 0 });
    }

    sendResponse(res, {
      progress: history.progress,
      watchedDuration: history.watchedDuration,
      lastWatched: history.lastWatched
    });
  } catch (error) {
    next(error);
  }
}

// Clear watch history
async function clearHistory(req, res, next) {
  try {
    await History.destroy({
      where: { userId: req.user.id }
    });

    res.json({ success: true, message: 'Watch history cleared' });
  } catch (error) {
    next(error);
  }
}

// Remove specific entry from history
async function removeHistoryEntry(req, res, next) {
  try {
    const { movieId } = req.params;

    const entry = await History.findOne({
      where: { userId: req.user.id, movieId }
    });

    if (!entry) {
      return res.status(404).json({ success: false, message: 'History entry not found' });
    }

    await entry.destroy();
    res.json({ success: true, message: 'History entry removed' });
  } catch (error) {
    next(error);
  }
}

module.exports = { 
  saveHistory, 
  getHistory,
  getContinueWatching,
  getMovieProgress,
  clearHistory,
  removeHistoryEntry
};
