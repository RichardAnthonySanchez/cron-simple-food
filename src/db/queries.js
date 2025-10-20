const pool = require("./pool");

async function getFoodByInc(increment) {
  const res = await pool.query(
    `SELECT *
     FROM branded_open_foods
     ORDER BY code DESC
     LIMIT 1
     OFFSET $1;`,
    [increment]
  );

  return res.rows[0];
}

module.exports = { getFoodByInc };
