const express = require('express');
const router = express.Router();

const {
    createRecipe,
    getAllRecipes,
    getRecipeById,
    updateRecipe,
    deleteRecipeById
} = require('../controllers/recipeControllers');

router.post('/', createRecipe);

router.get('/', getAllRecipes);

router.get('/:id', getRecipeById);

router.put('/:id',updateRecipe);

router.delete('/:id',  deleteRecipeById);

module.exports = router;