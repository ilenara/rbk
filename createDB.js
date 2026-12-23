const { data } = require('./data');
const { MongoClient } = require('mongodb');
const url = process.env.MONGO_URL || 'mongodb://127.0.0.1:27017/recipebook';
const client = new MongoClient(url);

async function main() {
    console.log(data);
    await client.connect();
    const db = client.db();
    const result = await db.collection('documents').insertMany([{ a: 1 }, { a: 2 }, { a: 3 }]);
    console.log('Добавлено документов:', result.insertedCount);
}
main().catch(function(error) {
    console.error(error.message);
    process.exitCode = 1;
}).finally(function() {
    return client.close();
});
