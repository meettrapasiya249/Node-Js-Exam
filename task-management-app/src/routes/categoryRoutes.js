const express = require('express');
const router = express.Router();
const { 
    getCategories, 
    getCategory, 
    createCategory, 
    updateCategory, 
    deleteCategory 
} = require('../controllers/categoryController');
const { protect } = require('../middleware/auth');
const { categoryValidation } = require('../middleware/validation');

// All category routes are protected
router.use(protect);

router.route('/')
    .get(getCategories)
    .post(categoryValidation, createCategory);

router.route('/:id')
    .get(getCategory)
    .put(categoryValidation, updateCategory)
    .delete(deleteCategory);

module.exports = router;