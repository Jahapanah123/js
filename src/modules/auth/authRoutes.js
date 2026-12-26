const {Router} = require('express');

function createAuthRoutes({ createUserController }) {
    const router = Router();
    router.post('/register', createUserController.handle);

    return router;
}

module.exports = createAuthRoutes;