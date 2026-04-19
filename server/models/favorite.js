const { DataTypes, Model } = require('sequelize');
const sequelize = require('../config/db');

class Favorite extends Model {}

Favorite.init({
  id: {
    type: DataTypes.INTEGER.UNSIGNED,
    primaryKey: true,
    autoIncrement: true,
  },
  userId: {
    type: DataTypes.INTEGER.UNSIGNED,
    allowNull: false,
    field: 'user_id',
  },
  movieId: {
    type: DataTypes.INTEGER.UNSIGNED,
    allowNull: false,
    field: 'movie_id',
  },
}, {
  sequelize,
  modelName: 'Favorite',
  tableName: 'favorites',
  timestamps: false,
});

module.exports = Favorite;
