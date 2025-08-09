const express = require('express');
const multer = require('multer');
const path = require('path');
const { createProduct, getProducts, getProductById, updateProduct, deleteProduct } = require('../controllers/productController');
const auth = require('../middleware/authMiddleware');
const role = require('../middleware/roleMiddleware');

const router = express.Router();

// Multer storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join('uploads'));
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + '-' + file.originalname);
  }
});
const upload = multer({ storage });

// Public
router.get('/', getProducts);
router.get('/:id', getProductById);

// Admin
router.post('/', auth, role('admin'), upload.array('images', 5), createProduct);
router.put('/:id', auth, role('admin'), upload.array('images', 5), updateProduct);
router.delete('/:id', auth, role('admin'), deleteProduct);

module.exports = router;


