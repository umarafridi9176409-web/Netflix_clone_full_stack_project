const { DataTypes, Model } = require('sequelize');
const sequelize = require('../config/db');

class History extends Model {}

History.init({
  id: {
    type: DataTypes.INTEGER.UNSIGNED,
    primaryKey: true,
    autoIncrement: true,
  },
  userId: {
    type: DataTypes.INTEGER.UNSIGNED,
    allowNull: false,
    field: 'user_id',
    index: true,
  },
  movieId: {
    type: DataTypes.INTEGER.UNSIGNED,
    allowNull: false,
    field: 'movie_id',
    index: true,
  },
  progress: {
    type: DataTypes.DECIMAL(5,2),
    allowNull: false,
    defaultValue: 0.0,
    comment: 'Progress percentage (0-100)',
  },
  watchedDuration: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0,
    field: 'watched_duration',
    comment: 'Duration watched in seconds',
  },
  lastWatched: {
    type: DataTypes.DATE,
    allowNull: false,
    defaultValue: DataTypes.NOW,
    field: 'last_watched',
    index: true,
  },
}, {
  sequelize,
  modelName: 'History',
  tableName: 'watch_history',
  timestamps: false,
});

module.exports = History;
