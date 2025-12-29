const pool = require("../db");

// Dashboard totals
const getDashboardData = async () => {
  const query = "SELECT public.get_dashboard_data() AS data;";
  const { rows } = await pool.query(query);
  return rows[0].data; // Stored function returns JSON
};

// Admin analytics (date filters, telecaller filters)
const getAdminAnalytics = async (dateRange, dateFrom, dateTo, telecallerName) => {
  const query = `
    SELECT public.get_analytics_dashboard($1, $2, $3, $4) AS data
  `;
  const values = [dateRange, dateFrom, dateTo, telecallerName];
  const { rows } = await pool.query(query, values);
  return rows[0].data; // already JSON from Postgres
};

module.exports = { getDashboardData, getAdminAnalytics };
