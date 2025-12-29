// models/roleModel.js
const pool = require('../db');

const getAllRoles = async () => {
  const result = await pool.query(`
    SELECT id, name, description, created_at
    FROM roles
    ORDER BY id
  `);
  return result.rows;
};

module.exports = { getAllRoles };
