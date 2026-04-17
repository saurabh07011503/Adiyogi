// Product routes
const express = require('express');
const router = express.Router();
const {
    getProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct,
} = require('../controllers/productController');

const { protect } = require('../middleware/authMiddleware');
const upload = require('../middleware/upload');

router.route('/').get(getProducts).post(protect, upload.single('imageFile'), createProduct);
router.route('/:id')
    .get(getProductById)
    .put(protect, upload.single('imageFile'), updateProduct)
    .delete(protect, deleteProduct);

module.exports = router;
