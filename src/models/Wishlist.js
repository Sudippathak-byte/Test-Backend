const { DataTypes, Model } = require('sequelize');
const { sequelize } = require('../config/db');

class Wishlist extends Model {}

Wishlist.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    }
  },
  {
    sequelize,
    modelName: 'Wishlist',
    tableName: 'wishlists'
  }
);

module.exports = Wishlist;


