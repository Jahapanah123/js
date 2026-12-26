const { Pool } = require('pg');

function createPool(config) {
  const pool = new Pool({
    connectionString: config.databaseUrl,
    max: config.dbPoolMax,                 // max connections
    idleTimeoutMillis: 30000,       // idle connection band
    connectionTimeoutMillis: 5000,  // 5s mein connect na ho toh error
  });

  pool.on('error', (err) => console.error('Idle DB client error', err));
  return pool;
}

module.exports = createPool;