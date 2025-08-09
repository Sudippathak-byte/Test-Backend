const express = require('express');
const { createCategory, getCategories, deleteCategory } = require('../controllers/categoryController');
const auth = require('../middleware/authMiddleware');
const role = require('../middleware/roleMiddleware');

const router = express.Router();

router.get('/', getCategories);
router.post('/', auth, role('admin'), createCategory);
router.delete('/:id', auth, role('admin'), deleteCategory);

module.exports = router;


