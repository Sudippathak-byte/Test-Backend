const express = require('express');
const { getDashboardStats } = require('../controllers/adminController');
const auth = require('../middleware/authMiddleware');
const role = require('../middleware/roleMiddleware');

const router = express.Router();

router.get('/stats', auth, role('admin'), getDashboardStats);

module.exports = router;


