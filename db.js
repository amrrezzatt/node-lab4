const mysql = require("mysql2/promise");
const CONFIG = require("./config");

const pool = mysql.createPool({
  host: CONFIG.DB.HOST,
  port: CONFIG.DB.PORT,
  user: CONFIG.DB.USER,
  password: CONFIG.DB.PASSWORD,
  database: CONFIG.DB.NAME,
  waitForConnections: true,
  connectionLimit: 10,
  ssl: CONFIG.DB.SSL ? {} : undefined
});

async function db(sql, params = []) {
  const [rows] = await pool.execute(sql, params);
  return rows;
}

module.exports = db;