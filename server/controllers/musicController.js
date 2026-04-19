const { Op } = require('sequelize');
const { Music } = require('../models');
const { sendResponse } = require('../utils/response');

// List all music with optional filtering
async function listMusic(req, res, next) {
  try {
    const { category, country, featured, page = 1, limit = 20 } = req.query;
    console.log('[Music] listMusic called with:', { category, country, featured });

    const where = {};
    if (category) where.category = { [Op.like]: `%${category}%` };
    if (country) where.country = { [Op.like]: `%${country}%` };
    if (featured === 'true') where.featured = true;

    const music = await Music.findAndCountAll({
      where,
      order: [['featured', 'DESC'], ['title', 'ASC']],
      limit: Number(limit),
      offset: (Number(page) - 1) * Number(limit),
    });

    console.log(`[Music] Found ${music.count} music items`);

    sendResponse(res, {
      total: music.count,
      page: Number(page),
      limit: Number(limit),
      totalPages: Math.ceil(music.count / limit),
      items: music.rows,
    });
  } catch (error) {
    console.error('[Music] listMusic error:', error.message);
    next(error);
  }
}

// Get single music item
async function getMusicById(req, res, next) {
  try {
    const { id } = req.params;
    const music = await Music.findByPk(id);

    if (!music) {
      return res.status(404).json({ success: false, message: 'Music not found' });
    }

    sendResponse(res, music);
  } catch (error) {
    next(error);
  }
}

// Search music
async function searchMusic(req, res, next) {
  try {
    const { q, page = 1, limit = 10 } = req.query;
    console.log('[Music] searchMusic:', q);

    if (!q || q.trim().length < 2) {
      return res.status(400).json({ success: false, message: 'Search query must be at least 2 characters' });
    }

    const music = await Music.findAndCountAll({
      where: {
        [Op.or]: [
          { title: { [Op.like]: `%${q}%` } },
          { artist: { [Op.like]: `%${q}%` } },
        ],
      },
      order: [['featured', 'DESC'], ['title', 'ASC']],
      limit: Number(limit),
      offset: (Number(page) - 1) * Number(limit),
    });

    console.log(`[Music] Search found ${music.count} results`);

    sendResponse(res, {
      total: music.count,
      page: Number(page),
      limit: Number(limit),
      totalPages: Math.ceil(music.count / limit),
      items: music.rows,
    });
  } catch (error) {
    console.error('[Music] searchMusic error:', error.message);
    next(error);
  }
}

module.exports = { listMusic, getMusicById, searchMusic };
