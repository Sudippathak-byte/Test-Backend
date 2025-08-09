const express = require('express');
const { addToWishlist, removeFromWishlist, getWishlist } = require('../controllers/wishlistController');
const auth = require('../middleware/authMiddleware');
const role = require('../middleware/roleMiddleware');

const router = express.Router();

router.get('/', auth, role('customer', 'admin'), getWishlist);
router.post('/', auth, role('customer', 'admin'), addToWishlist);
router.delete('/:productId', auth, role('customer', 'admin'), removeFromWishlist);

module.exports = router;


