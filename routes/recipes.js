const express = require('express');
const createError = require('http-errors');
const checkAuth = require('../middlewares/checkAuth');
const { Recipe } = require('../models/recipe');
const router = express.Router();

router.get('/', checkAuth, async function(req, res, next) {
    try {
        const recipes = await Recipe.find().sort({ title: 1 }).lean();
        res.render('recipes', { title: 'Все рецепты', recipes });
    } catch (error) {
        next(error);
    }
});
router.get('/:nick', checkAuth, async function(req, res, next) {
    try {
        const recipe = await Recipe.findOne({ nick: req.params.nick }).lean();
        if (!recipe) return next(createError(404, 'Рецепт не найден'));
        res.render('recipe', {
            title: recipe.title,
            picture: recipe.avatar,
            desc: recipe.desc,
            ingredients: recipe.ingredients,
            instructions: recipe.instructions
        });
    } catch (error) {
        next(error);
    }
});
module.exports = router;
