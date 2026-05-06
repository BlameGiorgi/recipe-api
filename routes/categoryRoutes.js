const express = require('express');
const router = express.Router();

const {
    createCategory,
    getAllCategory,
    getCategoryById,
    updateCategory,
    deleteCategoryById
} = require('../controllers/categoryControllers');

router.post('/', createCategory);

router.get('/', getAllCategory);

router.get('/:id', getCategoryById);

router.put('/:id', updateCategory);

router.delete('/:id', deleteCategoryById);

module.exports = router;