const {Pool} = require('pg');
require('dotenv').config();

const pool = new Pool({
    connectionString : process.env.DATABASE_URL,
    ssl:{
        rejectUnauthorized:false
    }
});

const testConnection = async ()=>{
    try{
        const client = pool.connect();
        console.log('PostgreSQL connected successfully');
    }catch(error){
        console.log(error);
    }
}

module.exports = {pool , testConnection};