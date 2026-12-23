const { User } = require('../models/user');

module.exports = async function(req, res, next) {
    res.locals.user = null;
    if (!req.session.user_id) return next();
    try {
        const user = await User.findById(req.session.user_id, { username: 1 }).lean();
        if (user) {
            res.locals.user = user;
        } else {
            delete req.session.user_id;
        }
        next();
    } catch (error) {
        next(error);
    }
};
