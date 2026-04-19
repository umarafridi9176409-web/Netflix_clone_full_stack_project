const { DataTypes, Model } = require('sequelize');
const sequelize = require('../config/db');

class Music extends Model {}

Music.init({
  id: {
    type: DataTypes.INTEGER.UNSIGNED,
    primaryKey: true,
    autoIncrement: true,
  },
  title: {
    type: DataTypes.STRING(255),
    allowNull: false,
  },
  artist: {
    type: DataTypes.STRING(255),
    allowNull: false,
  },
  albumCover: {
    type: DataTypes.STRING(500),
    allowNull: false,
    field: 'album_cover',
  },
  audioUrl: {
    type: DataTypes.STRING(500),
    allowNull: true,
    field: 'audio_url',
  },
  category: {
    type: DataTypes.STRING(100),
    allowNull: true,
    defaultValue: 'Pop',
  },
  country: {
    type: DataTypes.STRING(100),
    allowNull: true,
    defaultValue: 'USA',
  },
  duration: {
    type: DataTypes.INTEGER,
    allowNull: true,
    comment: 'Duration in seconds',
  },
  featured: {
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
  },
}, {
  sequelize,
  modelName: 'Music',
  tableName: 'music',
  timestamps: false,
});

module.exports = Music;
