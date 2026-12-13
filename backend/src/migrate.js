// Creates the tables if they are missing. Existing tables and data are left alone.
const fs = require("fs");
const path = require("path");
const pool = require("./db");

module.exports = async function migrate() {
    const sql = fs.readFileSync(path.join(__dirname, "..", "schema.sql"), "utf8");
    await pool.query(sql);
    await pool.end();
};
