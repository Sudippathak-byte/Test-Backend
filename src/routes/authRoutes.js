const express = require('express');
const router = express.Router();
const { register, login, logout } = require('../controllers/authController');
const auth = require('../middleware/authMiddleware');
const role = require('../middleware/roleMiddleware');

// Customer auth
router.post('/register', (req, res) => register(req, res, false));
router.post('/login', (req, res) => login(req, res, false));
router.post('/logout', auth, (req, res) => logout(req, res));

// Admin auth
router.post('/admin/register', (req, res) => register(req, res, true));
router.post('/admin/login', (req, res) => login(req, res, true));
router.post('/admin/logout', auth, role('admin'), (req, res) => logout(req, res));

module.exports = router;


