const { Pool } = require("pg");

// PostgreSQL allows about 100 connections by default, so all workers share a budget
const total = Number(process.env.DB_POOL_TOTAL) || 60;
const workerCount = Number(process.env.WORKER_COUNT) || 1;

const pool = new Pool({
    host: process.env.DB_HOST || "localhost",
    port: Number(process.env.DB_PORT) || 5432,
    database: process.env.DB_NAME || "codenest",
    user: process.env.DB_USER || "postgres",
    password: process.env.DB_PASSWORD,
    max: Math.max(2, Math.floor(total / workerCount)),
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 5000,
    statement_timeout: 5000
});

pool.on("error", (error) => {
    console.error("Unexpected PostgreSQL error:", error.message);
});

module.exports = pool;
