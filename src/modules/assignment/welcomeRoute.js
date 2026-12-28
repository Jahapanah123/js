const {Router} = require('express');

const router = Router();

router.get('/welcome/:username', (req, res) => {
    const username = req.params.username;
    const role = req.query.role;
    res.send(`Welcome ${username}, your role is ${role}`);
});

module.exports = router;