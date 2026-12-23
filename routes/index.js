const express = require('express');
const router = express.Router();
const { User } = require('../models/user');

router.get('/', function(req, res) {
    req.session.greeting = 'Welcome to RecipeBook';
    res.render('index', { title: 'RecipeBook' });
});

router.get('/logreg', function(req, res) {
    res.render('logreg', { title: 'Регистрация и вход', error: null });
});

router.post('/logreg', async function(req, res, next) {
    const username = typeof req.body.username === 'string' ? req.body.username.trim() : '';
    const password = req.body.password;
    if (!username || username.length > 40 || typeof password !== 'string' || password.length < 8 || password.length > 128) {
        return res.status(400).render('logreg', { title: 'Регистрация и вход', error: 'Введите имя и пароль от 8 до 128 символов.' });
    }
    try {
        let user = await User.findOne({ username });
        if (!user) {
            user = await User.create({ username, password });
        } else if (!user.checkPassword(password)) {
            return res.status(401).render('logreg', { title: 'Регистрация и вход', error: 'Неверный пароль.' });
        }
        req.session.regenerate(function(error) {
            if (error) return next(error);
            req.session.user_id = user._id.toString();
            req.session.save(function(saveError) {
                if (saveError) return next(saveError);
                res.redirect('/');
            });
        });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).render('logreg', { title: 'Регистрация и вход', error: 'Это имя уже занято. Попробуйте войти снова.' });
        }
        next(error);
    }
});

router.post('/logout', function(req, res, next) {
    req.session.destroy(function(error) {
        if (error) return next(error);
        res.clearCookie('connect.sid');
        res.redirect('/');
    });
});

module.exports = router;
