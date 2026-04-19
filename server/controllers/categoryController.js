const { Category, Movie } = require('../models');
const { sendResponse } = require('../utils/response');

async function listCategories(req, res, next) {
  try {
    const categories = await Category.findAll({ include: [{ model: Movie, as: 'movies', attributes: ['id'] }] });
    sendResponse(res, categories);
  } catch (error) {
    next(error);
  }
}

async function createCategory(req, res, next) {
  try {
    const category = await Category.create(req.body);
    sendResponse(res, category, 'Category created', 201);
  } catch (error) {
    next(error);
  }
}

module.exports = { listCategories, createCategory };
