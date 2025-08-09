const express = require('express');
const { addReview } = require('../controllers/reviewController');
const auth = require('../middleware/authMiddleware');
const role = require('../middleware/roleMiddleware');

const router = express.Router();

router.post('/', auth, role('customer', 'admin'), addReview);

module.exports = router;


