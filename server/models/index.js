const sequelize = require('../config/db');
const User = require('./user');
const Movie = require('./movie');
const Category = require('./category');
const Favorite = require('./favorite');
const History = require('./history');
const Music = require('./music');

User.hasMany(Favorite, { foreignKey: 'userId', as: 'favorites' });
Favorite.belongsTo(User, { foreignKey: 'userId' });
Movie.hasMany(Favorite, { foreignKey: 'movieId', as: 'movieFavorites' });
Favorite.belongsTo(Movie, { foreignKey: 'movieId' });

User.hasMany(History, { foreignKey: 'userId', as: 'watchHistory' });
History.belongsTo(User, { foreignKey: 'userId' });
Movie.hasMany(History, { foreignKey: 'movieId', as: 'historyItems' });
History.belongsTo(Movie, { foreignKey: 'movieId' });

Category.hasMany(Movie, { foreignKey: 'categoryId', as: 'movies' });
Movie.belongsTo(Category, { foreignKey: 'categoryId', as: 'category' });

module.exports = {
  sequelize,
  User,
  Movie,
  Category,
  Favorite,
  History,
  Music,
};
