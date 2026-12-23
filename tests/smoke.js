// Local smoke test: Express, templates and sessions with model stubs.
// A real MongoDB server is not required for this test.
const assert = require('node:assert/strict');
const mongoose = require('mongoose');
const session = require('express-session');
const MongoStore = require('connect-mongo');
const { Recipe } = require('../models/recipe');
const { User } = require('../models/user');
const { data } = require('../data');

mongoose.connect = async () => mongoose;
MongoStore.create = () => new session.MemoryStore();
const asQuery = value => ({ sort() { return this; }, lean: async () => value });
Recipe.find = () => asQuery(data);
Recipe.findOne = ({ nick }) => asQuery(data.find(item => item.nick === nick));
const users = [];
User.findOne = async ({ username }) => users.find(user => user.username === username);
User.create = async (input) => {
    const user = new User(input);
    await user.validate();
    users.push(user);
    return user;
};
User.findById = id => asQuery(users.find(user => String(user._id) === id));
const app = require('../app');

async function run() {
    let cookie = '';
    const server = app.listen(0, '127.0.0.1');
    await new Promise(resolve => server.once('listening', resolve));
    const base = `http://127.0.0.1:${server.address().port}`;
    async function request(path, fields) {
        const options = { redirect: 'manual', headers: { cookie } };
        if (fields) {
            options.method = 'POST';
            options.headers['content-type'] = 'application/x-www-form-urlencoded';
            options.body = new URLSearchParams(fields);
        }
        const response = await fetch(base + path, options);
        const newCookie = response.headers.get('set-cookie');
        if (newCookie) cookie = newCookie.split(';')[0];
        const body = await response.text();
        return { status: response.status, location: response.headers.get('location'), body };
    }
    try {
        const home = await request('/');
        assert.equal(home.status, 200);
        assert.match(home.body, /RecipeBook/);
        assert.match(home.body, /Тирамису/);
        assert.match(home.body, /Посещений в текущей сессии: 1/);
        const second = await request('/');
        assert.match(second.body, /Посещений в текущей сессии: 2/);
        const blocked = await request('/recipes/tiramisu');
        assert.equal(blocked.status, 302);
        assert.equal(blocked.location, '/');
        assert.match((await request('/logreg')).body, /Регистрация и вход/);
        const register = await request('/logreg', { username: 'student', password: 'testing123' });
        assert.equal(register.status, 302);
        assert.equal(users.length, 1);
        assert.notEqual(users[0].hashedPassword, 'testing123');
        assert.equal(users[0].checkPassword('testing123'), true);
        assert.match((await request('/')).body, /Привет, student/);
        assert.match((await request('/recipes')).body, /Крем-брюле/);
        const detail = await request('/recipes/tiramisu');
        assert.equal(detail.status, 200);
        assert.match(detail.body, /Ингредиенты/);
        assert.equal((await request('/recipes/nonexistent')).status, 404);
        assert.equal((await request('/logout', {})).status, 302);
        assert.equal((await request('/recipes')).status, 302);
        const wrong = await request('/logreg', { username: 'student', password: 'incorrect' });
        assert.equal(wrong.status, 401);
        assert.match(wrong.body, /Неверный пароль/);
        const login = await request('/logreg', { username: 'student', password: 'testing123' });
        assert.equal(login.status, 302);
        assert.equal((await request('/recipes')).status, 200);
        assert.equal(users.length, 1);
        console.log('Smoke test passed (in-memory stubs; MongoDB not exercised).');
    } finally {
        await new Promise(resolve => server.close(resolve));
    }
}
run().catch(error => { console.error(error); process.exitCode = 1; });
