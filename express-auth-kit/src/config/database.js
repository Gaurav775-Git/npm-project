const { Pool } = require('pg');

const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
});

const createTable = async () => {
    const query = `
        CREATE TABLE IF NOT EXISTS users (
            id SERIAL PRIMARY KEY,
            email VARCHAR UNIQUE NOT NULL,
            password VARCHAR NOT NULL,
            created_at TIMESTAMP DEFAULT NOW()
        )
    `;
    try {
        await pool.query(query);
    } catch (error) {
        console.error('Error creating users table:', error);
    }
};

module.exports = {
    pool,
    createTable,
};