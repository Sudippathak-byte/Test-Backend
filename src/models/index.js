const { sequelize } = require('../config/db');

const User = require('./User');
const Admin = require('./Admin');
const Product = require('./Product');
const Category = require('./Category');
const Order = require('./Order');
const OrderItem = require('./OrderItem');
const Review = require('./Review');
const Wishlist = require('./Wishlist');

// Associations
// Category 1 - M Product
Category.hasMany(Product, { foreignKey: { name: 'categoryId', allowNull: true }, onDelete: 'SET NULL' });
Product.belongsTo(Category, { foreignKey: { name: 'categoryId', allowNull: true } });

// User 1 - M Order
User.hasMany(Order, { foreignKey: { name: 'userId', allowNull: false }, onDelete: 'CASCADE' });
Order.belongsTo(User, { foreignKey: { name: 'userId', allowNull: false } });

// Order 1 - M OrderItem
Order.hasMany(OrderItem, { foreignKey: { name: 'orderId', allowNull: false }, onDelete: 'CASCADE' });
OrderItem.belongsTo(Order, { foreignKey: { name: 'orderId', allowNull: false } });

// Product 1 - M OrderItem
Product.hasMany(OrderItem, { foreignKey: { name: 'productId', allowNull: false }, onDelete: 'CASCADE' });
OrderItem.belongsTo(Product, { foreignKey: { name: 'productId', allowNull: false } });

// User 1 - M Review; Product 1 - M Review
User.hasMany(Review, { foreignKey: { name: 'userId', allowNull: false }, onDelete: 'CASCADE' });
Review.belongsTo(User, { foreignKey: { name: 'userId', allowNull: false } });
Product.hasMany(Review, { foreignKey: { name: 'productId', allowNull: false }, onDelete: 'CASCADE' });
Review.belongsTo(Product, { foreignKey: { name: 'productId', allowNull: false } });

// Wishlist M - M (implemented as explicit join table model)
User.hasMany(Wishlist, { foreignKey: { name: 'userId', allowNull: false }, onDelete: 'CASCADE' });
Wishlist.belongsTo(User, { foreignKey: { name: 'userId', allowNull: false } });
Product.hasMany(Wishlist, { foreignKey: { name: 'productId', allowNull: false }, onDelete: 'CASCADE' });
Wishlist.belongsTo(Product, { foreignKey: { name: 'productId', allowNull: false } });

module.exports = {
  sequelize,
  User,
  Admin,
  Product,
  Category,
  Order,
  OrderItem,
  Review,
  Wishlist
};


