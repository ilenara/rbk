const express = require('express');
const router = express.Router();

router.get('/', function(req, res) {
    req.session.greeting = 'Welcome to RecipeBook';
    res.render('index', { title: 'RecipeBook' });
});

router.get('/logreg', function(req, res) {
    res.render('logreg', { title: 'Регистрация и вход' });
});

module.exports = router;
