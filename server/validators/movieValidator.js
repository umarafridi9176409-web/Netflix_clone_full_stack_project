const { body, param, query } = require('express-validator');

const movieIdValidator = [
  param('id').isInt().withMessage('Movie ID must be an integer'),
];

const createMovieValidator = [
  body('title').notEmpty().withMessage('Title is required'),
  body('description').notEmpty().withMessage('Description is required'),
  body('thumbnail').isURL().withMessage('Thumbnail must be a valid URL'),
  body('banner').isURL().withMessage('Banner must be a valid URL'),
  body('videoUrl').isURL().withMessage('Video URL must be valid'),
  body('categoryId').isInt().withMessage('Category ID is required'),
  body('rating').isFloat({ min: 0, max: 10 }).withMessage('Rating must be between 0 and 10'),
  body('year').isInt({ min: 1900, max: 2100 }).withMessage('Year must be valid'),
];

const listMoviesValidator = [
  query('category').optional().isString(),
  query('year').optional().isInt(),
  query('rating').optional().isFloat({ min: 0, max: 10 }),
  query('search').optional().isString(),
  query('page').optional().isInt({ min: 1 }),
  query('limit').optional().isInt({ min: 1, max: 50 }),
];

module.exports = { movieIdValidator, createMovieValidator, listMoviesValidator };
