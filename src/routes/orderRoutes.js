const express = require('express');
const { createOrder, updateOrderStatus, getOrders } = require('../controllers/orderController');
const auth = require('../middleware/authMiddleware');
const role = require('../middleware/roleMiddleware');

const router = express.Router();

router.post('/', auth, role('customer'), createOrder);
router.get('/', auth, role('customer'), getOrders);
router.put('/:id/status', auth, role('admin'), updateOrderStatus);

module.exports = router;


