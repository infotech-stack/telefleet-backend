// models/lutModel.js
const pool = require('../db');

const getAllRoles = async () => {
  const result = await pool.query('SELECT * FROM roles ORDER BY id ASC');
  return result.rows;
};

const getLeadStatuses = async () => {
  const result = await pool.query('SELECT * FROM lead_statuses ORDER BY id ASC');
  return result.rows;
};

const getCallStatuses = async () => {
  const result = await pool.query('SELECT * FROM call_statuses ORDER BY id ASC');
  return result.rows;
};

const getLeadOutcomes = async () => {
  const result = await pool.query('SELECT * FROM lead_outcomes ORDER BY id ASC');
  return result.rows;
};

module.exports = {
  getAllRoles,
  getLeadStatuses,
  getCallStatuses,
  getLeadOutcomes,
};
