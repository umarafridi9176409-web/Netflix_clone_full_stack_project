const express = require('express');
const { 
  saveHistory, 
  getHistory,
  getContinueWatching,
  getMovieProgress,
  clearHistory,
  removeHistoryEntry
} = require('../controllers/historyController');
const { authenticate } = require('../middlewares/authMiddleware');

const router = express.Router();

router.use(authenticate);

// History operations
router.get('/', getHistory);
router.get('/continue-watching', getContinueWatching);
router.get('/:movieId/progress', getMovieProgress);
router.post('/', saveHistory);
router.delete('/', clearHistory);
router.delete('/:movieId', removeHistoryEntry);

module.exports = router;
