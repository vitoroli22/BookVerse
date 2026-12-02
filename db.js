// Conexão PostgreSQL com Pool, no padrão do portfólio do professor.
require('dotenv').config();
const { Pool } = require('pg');
const pool = new Pool({
    host: process.env.PG_HOST || 'localhost',
    port: Number(process.env.PG_PORT || 5432),
    database: process.env.PG_DATABASE || 'bookverse',
    user: process.env.PG_USER || 'postgres',
    password: process.env.PG_PASSWORD,
});
module.exports = pool;
