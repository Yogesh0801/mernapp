const Recipe = require('../models/recipe')
const getRecipes = async (req, res) => {
    const recipes = await Recipe.find();
    return res.json(recipes);
};
const getRecipe = async (req, res) => {
    const recipe = await Recipe.findById(req.params.id)
    return res.json(recipe);
};
const addRecipe = async (req, res) => {
    const { title, ingredients, instructions, time } = req.body;
    if (!title || !ingredients || !instructions) {
        res.json({ message: 'please provide all require fields' })
    }
    const newRecipe = await Recipe.create({
        title, ingredients, instructions, time
    })
    return res.json(newRecipe);
};
const editRecipe = (req, res) => {
    res.json({ message: 'editing recipe here' });
};
const deleteRecipe = (req, res) => {
    res.json({ message: 'deleting recipe here' });
};


module.exports = { getRecipes, getRecipe, addRecipe, editRecipe, deleteRecipe };