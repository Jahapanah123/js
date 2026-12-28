const { Router } = require('express');

const router = Router();

router.get('/products', (req, res) => {
    res.send('Here is the list of all products.');
});

router.post('/products', (req, res) => {
    res.send('A new product has been added.');
});

module.exports = router;