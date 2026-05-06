const mongoose = require('mongoose');
const string_decoder = require("node:string_decoder");

const ingredientsSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true

    },
    amount: Number,
    unit: Number

})

const RecipeSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    category: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Category',


    },
    ingredients: [ingredientsSchema],
    steps: [String],
    cookingTime: {type: Number},
    servings: {
        type: Number,
        default: 4
    },
    difficulty: {
        type: String,
        enum: ['easy', 'medium', 'hard']
    },
    isVegetarian:{
        type: Boolean,
        default: false
    },
    rating: {
        type: Number,
        min:1,
        max:5
    }

});
const recipeSchema = new mongoose.Schema({
    username: String,
    password: {type: String, required: true},
    updatedAt: Date
}, {timestamps: true});

recipeSchema.pre('save', async function (next) {
    try {
        this.slug = this.name.toLowerCase().trim().replaceAll(' ', '-')
        next();
    } catch (err) {
        next(err);
    }


});
const Recipes = mongoose.model('Recipe', RecipeSchema);
module.exports = Recipes;