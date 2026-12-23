const express = require('express');
const router = express.Router();

router.get('/', function(req, res) {
    res.send('Маршрутизатор рецептов');
});
router.get('/:nick', function(req, res) {
    res.send(req.params.nick);
});
module.exports = router;
