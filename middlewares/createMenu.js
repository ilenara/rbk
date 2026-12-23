const { Recipe } = require('../models/recipe');

module.exports = async function(req, res, next) {
    res.locals.nav = [];
    try {
        const menu = await Recipe.find({}, { _id: 0, title: 1, nick: 1 }).sort({ title: 1 }).lean();
        res.locals.nav = menu;
        next();
    } catch (error) {
        next(error);
    }
};
