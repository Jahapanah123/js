const express = require('express');

function createApp({ pool,authRouter,errorHandler }) {
  const app = express();

  app.use(express.json());   // JSON body padhne ke liye

  app.get('/health', async (req, res) => {
    await pool.query('SELECT 1');   // DB connectivity check
    res.json({ status: 'ok' });
  });

  // Mount the auth router
  app.use('/auth', authRouter);

  // Error handling middleware

  app.use(errorHandler);

  return app;   
}

module.exports = createApp;