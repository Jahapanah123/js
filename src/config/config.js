require('dotenv').config();

const keys = [
    'PORT',
    'DATABASE_URL',
    'DB_POOL_MAX',
    'JWT_SECRET',
    'JWT_EXPIRES_IN',
];

for (const key of keys) {
    if (!process.env[key] || process.env[key].trim() === '') {
        throw new Error(`Missing required environment variable: ${key}`);
    }
}

const config = {
    port: Number(process.env.PORT),
    databaseUrl: process.env.DATABASE_URL,
    dbPoolMax: Number(process.env.DB_POOL_MAX),
    jwtSecret: process.env.JWT_SECRET,
    jwtExpiresIn: process.env.JWT_EXPIRES_IN,
};

if (!Number.isInteger(config.port) || config.port < 1 || config.port > 65535) {
    throw new Error('PORT must be a valid port number');
}

if (!Number.isInteger(config.dbPoolMax) || config.dbPoolMax < 1) {
    throw new Error('DB_POOL_MAX must be a positive integer');
}

if (config.jwtSecret.length < 32 || config.jwtSecret === 'your_secret_key_here') {
    throw new Error('JWT_SECRET is invalid or too weak');
}

module.exports = config;