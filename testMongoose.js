const mongoose = require('mongoose');
const schema = new mongoose.Schema({ name: String });
schema.methods.describe = function() {
    console.log('Десерт: ' + this.name);
};
const Recipe = mongoose.model('Recipe', schema);
async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/testRecipeBook');
    const recipe = new Recipe({ name: 'Тирамису' });
    await recipe.save();
    recipe.describe();
}
main().catch(console.error).finally(function() {
    return mongoose.disconnect();
});
