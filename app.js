const createError = require('http-errors');
const express = require('express');
const path = require('path');
const MongoStore = require('connect-mongo');
const session = require('express-session');
const crypto = require('crypto');
const cookieParser = require('cookie-parser');
const logger = require('morgan');
const mongoose = require('mongoose');
const { mongoUrl } = require('./config/db');
const indexRouter = require('./routes/index');
const usersRouter = require('./routes/users');
const recipesRouter = require('./routes/recipes');

const app = express();
app.locals.dbReady = mongoose.connect(mongoUrl, { serverSelectionTimeoutMS: 5000 });
app.engine('ejs', require('ejs-locals'));
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');
app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use('/bootstrap', express.static(path.join(__dirname, 'node_modules/bootstrap/dist')));
app.use(express.static(path.join(__dirname, 'public')));
app.use(session({
    secret: process.env.SESSION_SECRET || crypto.randomBytes(32).toString('hex'),
    cookie: { maxAge: 30 * 60 * 1000, httpOnly: true, sameSite: 'lax' },
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({ mongoUrl })
}));
app.use(function(req, res, next) {
    req.session.counter = (req.session.counter || 0) + 1;
    res.locals.counter = req.session.counter;
    next();
});
app.use(require('./middlewares/createMenu'));
app.use(require('./middlewares/createUser'));
app.use('/', indexRouter);
app.use('/users', usersRouter);
app.use('/recipes', recipesRouter);

app.use(function(req, res, next) {
    next(createError(404));
});
app.use(function(err, req, res, next) {
    res.status(err.status || 500);
    res.render('error', { title: 'Ошибка', message: err.message, status: err.status || 500 });
});
module.exports = app;
