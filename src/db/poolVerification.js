//dependency injection for the database pool
const createPool = require('./pool');
const config = require('../config/config');

const pool = createPool(config);

async function connectDB() {
    await pool.query('SELECT 1');
    console.log('Database connected successfully');
}

module.exports = { pool, connectDB };