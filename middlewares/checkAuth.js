// Страницы книги доступны только после входа.
function checkAuth(req, res, next) {
    const currentUser = res.locals.user;
    if (currentUser && req.session.user_id === String(currentUser._id)) {
        return next();
    }
    return res.redirect('/');
}

module.exports = checkAuth;
