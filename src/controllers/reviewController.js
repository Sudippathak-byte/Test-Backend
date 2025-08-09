const { Review, Order, OrderItem } = require('../models');

async function addReview(req, res) {
  try {
    const { productId, rating, comment } = req.body;
    if (!productId || !rating) return res.status(400).json({ message: 'productId and rating are required' });

    // Ensure user purchased the product
    const order = await Order.findOne({
      where: { userId: req.user.id },
      include: [{ model: OrderItem, where: { productId }, required: true }]
    });
    if (!order) return res.status(400).json({ message: 'You can only review purchased products' });

    const review = await Review.create({ userId: req.user.id, productId, rating, comment });
    res.status(201).json(review);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

module.exports = { addReview };


