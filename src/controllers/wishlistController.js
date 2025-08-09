const { Wishlist, Product } = require('../models');

async function addToWishlist(req, res) {
  try {
    const { productId } = req.body;
    if (!productId) return res.status(400).json({ message: 'productId is required' });
    const existing = await Wishlist.findOne({ where: { userId: req.user.id, productId } });
    if (existing) return res.status(400).json({ message: 'Already in wishlist' });
    const entry = await Wishlist.create({ userId: req.user.id, productId });
    res.status(201).json(entry);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

async function removeFromWishlist(req, res) {
  try {
    const { productId } = req.params;
    const entry = await Wishlist.findOne({ where: { userId: req.user.id, productId } });
    if (!entry) return res.status(404).json({ message: 'Not in wishlist' });
    await entry.destroy();
    res.json({ message: 'Removed from wishlist' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

async function getWishlist(req, res) {
  try {
    const items = await Wishlist.findAll({ where: { userId: req.user.id }, include: [{ model: Product }] });
    res.json(items);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

module.exports = { addToWishlist, removeFromWishlist, getWishlist };


