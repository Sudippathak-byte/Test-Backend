const { User, Order } = require('../models');

async function getDashboardStats(req, res) {
  try {
    const usersCount = await User.count();
    const ordersCount = await Order.count();
    res.json({ usersCount, ordersCount });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

module.exports = { getDashboardStats };


