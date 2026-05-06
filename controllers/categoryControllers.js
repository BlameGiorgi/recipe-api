const Category = require('../models/Category')

const createCategory = async (req, res) => {
    try {
        const newCategory = await Category.create(req.body)
        res.status(201).json(newCategory)
    } catch (error) {
        res.status(400).json({message: error.message})
    }
}

const getAllCategory = async (req, res) => {
    try {
        const categories = await Category.find()
        res.status(200).json(categories)
    } catch (error) {
        res.status(400).json({message: error.message})
    }
}

const getCategoryById = async (req, res) => {
    try {
        const category = await Category.findById(req.params.id)
        if (!category) {
            res.status(404).json({message: 'Category not found'})
        }
        res.status(200).json(category)
    } catch (error) {
        res.status(404).json({message: error.message})
    }
}

const updateCategory = async (id) => {
    try {
        const updatedCategory = await Category.findByIdAndUpdate(
            id,
            { name: 'ახალი კატეგორია' },
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedCategory) {
            console.log('კატეგორია ვერ მოიძებნა');
            return;
        }

        console.log('✅ განახლდა:', updatedCategory);
    } catch (error) {
        console.error(error.message);
    }
}

const deleteCategoryById = async (id) => {
    const deletedCategory = await Category.findByIdAndDelete(id);

    if (!deletedCategory) {
        console.log('მომხმარებელი ვერ მოიძებნა');
        return null;
    }

    console.log('✅ წაიშალა:', deletedCategory.name);
    return deletedCategory;
};
module.exports = {
    createCategory,
    getAllCategory,
    getCategoryById,
    updateCategory,
    deleteCategoryById
}