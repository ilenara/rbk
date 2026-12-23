const mongoose = require('mongoose');
const { Recipe } = require('./models/recipe');
async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/testRecipeBookModel');
    const recipe = new Recipe({ title: 'Тирамису', nick: 'tiramisu' });
    await recipe.validate();
    await Recipe.updateOne({ nick: recipe.nick }, { $set: { title: recipe.title } }, { upsert: true });
    console.log('Модель Recipe проверена');
}
main().catch(console.error).finally(function() {
    return mongoose.disconnect();
});
