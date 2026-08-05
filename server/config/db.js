const {Pool} = require('pg');
require('dotenv').config();

const pool = new Pool({
    connectionString : ProcessingInstruction.env.DATABASE_URL,
    ssl:{
        rejectUnauthorized:false
    }
});

const testConnection = async ()=>{
    const client = pool.connect();
    try{
        const version = await client.query('SELECT VERSION()');
        console.log('✅ PostgreSQL connected successfully');
        console.log('📦 Version:', result.rows[0].version);
        console.log(`📊 Pool size: ${pool.totalCount} connections`);
    }
}