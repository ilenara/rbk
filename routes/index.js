const express = require('express');
const router = express.Router();

router.get('/', function(req, res) {
    res.render('index', { title: 'RecipeBook' });
});

router.get('/tiramisu', function(req, res) {
    res.send('<h1>Страница: Тирамису</h1>');
});

router.get('/creme-brulee', function(req, res) {
    res.send('<h1>Страница: Крем-брюле</h1>');
});

router.get('/panna-cotta', function(req, res) {
    res.send('<h1>Страница: Панна-котта</h1>');
});

module.exports = router;
