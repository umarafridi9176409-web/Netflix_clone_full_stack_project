const express = require('express');
const { listMusic, getMusicById, searchMusic } = require('../controllers/musicController');

const router = express.Router();

// Public endpoints
router.get('/search', searchMusic);
router.get('/', listMusic);
router.get('/:id', getMusicById);

module.exports = router;
