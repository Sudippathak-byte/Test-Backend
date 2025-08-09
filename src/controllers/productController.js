const { Product, Category } = require('../models');

async function createProduct(req, res) {
  try {
    const { name, description, price, stock, categoryId } = req.body;
    const images = (req.files || []).map((f) => f.path.replace(/\\/g, '/'));
    const product = await Product.create({ name, description, price, stock, images, categoryId: categoryId || null });
    res.status(201).json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

async function getProducts(req, res) {
  try {
    const { q } = req.query;
    const where = q
      ? { name: { [require('sequelize').Op.like]: `%${q}%` } }
      : {};
    const products = await Product.findAll({ where, include: [{ model: Category, attributes: ['id', 'name'] }] });
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

async function getProductById(req, res) {
  try {
    const product = await Product.findByPk(req.params.id, { include: [{ model: Category, attributes: ['id', 'name'] }] });
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

async function updateProduct(req, res) {
  try {
    const { name, description, price, stock, categoryId } = req.body;
    const product = await Product.findByPk(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found' });
    const newImages = (req.files || []).map((f) => f.path.replace(/\\/g, '/'));
    const images = Array.isArray(product.images) ? [...product.images, ...newImages] : newImages;
    await product.update({ name, description, price, stock, images, categoryId: categoryId || null });
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

async function deleteProduct(req, res) {
  try {
    const product = await Product.findByPk(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found' });
    await product.destroy();
    res.json({ message: 'Product deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

module.exports = { createProduct, getProducts, getProductById, updateProduct, deleteProduct };


