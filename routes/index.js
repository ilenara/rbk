const express = require('express');
const router = express.Router();

router.get('/', function(req, res) {
    res.cookie('greeting', 'Welcome to RecipeBook', { sameSite: 'lax' });
    res.render('index', { title: 'RecipeBook' });
});

module.exports = router;
