const mongoose = require('mongoose');
const Recipe = mongoose.model('Recipe', { name: String });
async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/testRecipeBook');
    const recipe = new Recipe({ name: 'Тирамису' });
    await recipe.save();
    console.log('Рецепт сохранён:', recipe.name);
}
main().catch(console.error).finally(function() {
    return mongoose.disconnect();
});
