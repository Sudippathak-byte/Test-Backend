const Stripe = require('stripe');
const { sequelize, Order, OrderItem, Product, User } = require('../models');
const sendEmail = require('../utils/sendEmail');

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || '');

async function createOrder(req, res) {
  const t = await sequelize.transaction();
  try {
    const { items, paymentMethodId } = req.body; // items: [{ productId, quantity }]
    if (!Array.isArray(items) || items.length === 0) {
      await t.rollback();
      return res.status(400).json({ message: 'No items provided' });
    }

    // calculate total and validate stock
    let totalAmount = 0;
    const products = await Product.findAll({ where: { id: items.map((i) => i.productId) } });
    const productMap = new Map(products.map((p) => [p.id, p]));
    for (const item of items) {
      const product = productMap.get(item.productId);
      if (!product) throw new Error('Product not found');
      if (product.stock < item.quantity) throw new Error('Insufficient stock');
      totalAmount += Number(product.price) * item.quantity;
    }

    // Stripe Payment Intent (test mode)
    let paymentStatus = 'pending';
    if (process.env.STRIPE_SECRET_KEY) {
      const paymentIntent = await stripe.paymentIntents.create({
        amount: Math.round(totalAmount * 100),
        currency: 'usd',
        payment_method: paymentMethodId,
        confirm: true,
        automatic_payment_methods: { 
          enabled: true,
          allow_redirects: 'never'
        }
      });
      paymentStatus = paymentIntent.status === 'succeeded' ? 'paid' : 'failed';
      if (paymentStatus !== 'paid') throw new Error('Payment failed');
    }

    const order = await Order.create(
      {
        userId: req.user.id,
        totalAmount,
        paymentStatus,
        orderStatus: paymentStatus === 'paid' ? 'approved' : 'pending'
      },
      { transaction: t }
    );

    for (const item of items) {
      const product = productMap.get(item.productId);
      await OrderItem.create(
        { orderId: order.id, productId: product.id, quantity: item.quantity, price: product.price },
        { transaction: t }
      );
      await product.update({ stock: product.stock - item.quantity }, { transaction: t });
    }

    await t.commit();

    // Send email (best-effort)
    try {
      const user = await User.findByPk(req.user.id);
      await sendEmail({
        to: user.email,
        subject: 'Order Confirmation',
        html: `<p>Hi ${user.name}, your order ${order.id} has been placed successfully.</p>`
      });
    } catch (_) {}

    res.status(201).json(order);
  } catch (err) {
    await t.rollback();
    res.status(500).json({ message: err.message });
  }
}

async function updateOrderStatus(req, res) {
  try {
    const { status } = req.body; // approved, shipped, completed, cancelled
    const order = await Order.findByPk(req.params.id);
    if (!order) return res.status(404).json({ message: 'Order not found' });
    await order.update({ orderStatus: status });
    res.json(order);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

async function getOrders(req, res) {
  try {
    const orders = await Order.findAll({ where: { userId: req.user.id }, include: [OrderItem] });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

module.exports = { createOrder, updateOrderStatus, getOrders };


