const dbHost = process.env.DB_HOST;
const dbUser = process.env.DB_USER;
const dbPass = process.env.DB_PASS;

const pkg = require("pg");
const { Pool } = pkg;

const pool = new Pool({
  host: "localhost",
  user: dbUser,
  database: "simple_foods",
  password: dbPass,
  port: 5432,
});

module.exports = pool;
