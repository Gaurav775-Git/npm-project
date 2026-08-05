const { Pool } = require('pg');
const { createTable } = require('./config/database');

const init = async (config) => {
    const pool = new Pool({
        connectionString: config.databaseUrl,
    });

    await createTable(pool);

    return {
        authRoutes: require('./routes/authRoutes')(pool),
        protect: require('./middleware/auth').protect,
    };
};

module.exports = init;