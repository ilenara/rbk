const express = require('express');
const router = express.Router();

router.get('/', function(req, res) {
    req.session.greeting = 'Welcome to RecipeBook';
    res.render('index', { title: 'RecipeBook' });
});

router.get('/logreg', function(req, res) {
    res.render('logreg', { title: 'Регистрация и вход' });
});

router.post('/logreg', function(req, res) {
    const username = req.body.username;
    const password = req.body.password;
    if (typeof username !== 'string' || typeof password !== 'string') {
        return res.status(400).send('Введите имя и пароль');
    }
    res.send('Данные формы успешно получены сервером');
});

module.exports = router;
