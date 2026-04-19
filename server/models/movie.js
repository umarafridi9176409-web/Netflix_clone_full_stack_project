const { DataTypes, Model } = require('sequelize');
const sequelize = require('../config/db');

class Movie extends Model {}

Movie.init({
  id: {
    type: DataTypes.INTEGER.UNSIGNED,
    primaryKey: true,
    autoIncrement: true,
  },
  categoryId: {
    type: DataTypes.INTEGER.UNSIGNED,
    allowNull: true,
    field: 'category_id',
  },
  title: {
    type: DataTypes.STRING(255),
    allowNull: false,
    index: true,
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: false,
  },
  thumbnail: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  banner: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  videoUrl: {
    type: DataTypes.STRING,
    allowNull: false,
    field: 'video_url',
  },
  rating: {
    type: DataTypes.DECIMAL(3,1),
    allowNull: false,
    defaultValue: 7.0,
  },
  year: {
    type: DataTypes.INTEGER.UNSIGNED,
    allowNull: false,
    index: true,
  },
  popularity: {
    type: DataTypes.DECIMAL(10,2),
    allowNull: false,
    defaultValue: 0,
    index: true,
  },
  duration: {
    type: DataTypes.INTEGER,
    allowNull: true,
    comment: 'Duration in minutes',
  },
  releaseDate: {
    type: DataTypes.DATE,
    allowNull: true,
    field: 'release_date',
  },
  genres: {
    type: DataTypes.JSON,
    allowNull: true,
    defaultValue: [],
  },
  language: {
    type: DataTypes.STRING(10),
    allowNull: true,
    defaultValue: 'en',
  },
  country: {
    type: DataTypes.STRING(100),
    allowNull: true,
  },
  director: {
    type: DataTypes.STRING(255),
    allowNull: true,
  },
  cast: {
    type: DataTypes.JSON,
    allowNull: true,
    defaultValue: [],
  },
  tmdbId: {
    type: DataTypes.INTEGER,
    allowNull: true,
    unique: true,
    field: 'tmdb_id',
  },
  featured: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: false,
  },
  trending: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: false,
  },
  createdAt: {
    type: DataTypes.DATE,
    allowNull: false,
    defaultValue: DataTypes.NOW,
    field: 'created_at',
  },
  updatedAt: {
    type: DataTypes.DATE,
    allowNull: false,
    defaultValue: DataTypes.NOW,
    field: 'updated_at',
    onUpdate: DataTypes.NOW,
  },
}, {
  sequelize,
  modelName: 'Movie',
  tableName: 'movies',
  timestamps: false,
});

module.exports = Movie;
