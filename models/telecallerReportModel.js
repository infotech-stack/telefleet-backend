const pool = require('../db');

/**
 * Call the stored function to get telecaller reports stats
 * @param {number} userId 
 * @param {string} [date] (YYYY-MM-DD)
 */
const getTelecallerReportStats = async (userId, date) => {
  const query = `
    SELECT public.get_telecaller_reports_stats($1, $2) AS stats
  `;
  const values = [userId, date || null]; // null defaults to CURRENT_DATE

  const result = await pool.query(query, values);
  return result.rows.length ? result.rows[0].stats : null;
};

const getTelecallerDashboard = async (userId) => {
  const query = `
    SELECT public.get_telecaller_dashboard($1) AS dashboard
  `;
  const values = [userId];
  const result = await pool.query(query, values);
  return result.rows.length? result.rows[0].dashboard : null;
}

module.exports = {
  getTelecallerReportStats,
  getTelecallerDashboard
};

