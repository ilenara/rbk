const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const recipeSchema = new Schema({
    title: { type: String, required: true },
    nick: { type: String, unique: true, required: true },
    avatar: String,
    desc: String,
    ingredients: String,
    instructions: String,
    created: { type: Date, default: Date.now }
});
module.exports.Recipe = mongoose.model('Recipe', recipeSchema);
