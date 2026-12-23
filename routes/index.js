const express = require('express');
const router = express.Router();

router.get('/', function(req, res) {
    res.render('index', { title: 'RecipeBook' });
});

router.get('/tiramisu', function(req, res) {
    res.render('recipe', {
        title: 'Тирамису',
        picture: '/images/tiramisu.png',
        desc: 'Классический итальянский десерт с маскарпоне.'
    });
});

router.get('/creme-brulee', function(req, res) {
    res.render('recipe', {
        title: 'Крем-брюле',
        picture: '/images/creme-brulee.png',
        desc: 'Нежный французский десерт с хрустящей карамелью.'
    });
});

router.get('/panna-cotta', function(req, res) {
    res.render('recipe', {
        title: 'Панна-котта',
        picture: '/images/panna-cotta.png',
        desc: 'Сливочное наслаждение с ягодным соусом.'
    });
});

module.exports = router;
