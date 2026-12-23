const { data } = require('./data');
const { MongoClient } = require('mongodb');
const { mongoUrl: url } = require('./config/db');
const client = new MongoClient(url);

async function main() {
    await client.connect();
    const db = client.db();
    const collection = db.collection('recipes');
    await collection.createIndex({ nick: 1 }, { unique: true });
    for (const recipe of data) {
        await collection.updateOne({ nick: recipe.nick }, { $set: recipe, $setOnInsert: { created: new Date() } }, { upsert: true });
    }
    console.log('Посев завершён. Рецептов:', await collection.countDocuments());
}
main().catch(function(error) {
    console.error(error.message);
    process.exitCode = 1;
}).finally(function() {
    return client.close();
});
