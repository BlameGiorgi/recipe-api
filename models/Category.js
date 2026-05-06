const mongoose = require('mongoose');

const CategorySchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        unique: true,
    },
    slug: {
        type: String,
        unique: true,
    },
    description: {
        type: String,
    }

});
const categorySchema = new mongoose.Schema({
    username: String,
    password: {type: String, required: true},
    updatedAt: Date
}, {timestamps: true});

categorySchema.pre('save',  async function (next) {
    try{
        this.slug = this.name.toLowerCase().trim().replaceAll(' ', '-')
        next();
    } catch (err) {
        next(err);
    }


});
const Category = mongoose.model('Category', CategorySchema); module.exports = Category;

