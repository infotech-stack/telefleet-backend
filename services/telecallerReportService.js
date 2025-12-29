const telecallerReportModel = require('../models/telecallerReportModel');

/**
 * Fetch telecaller report stats from the database
 * @param {number} userId
 * @param {string} [date] - optional (YYYY-MM-DD), defaults to today
 */
const fetchTelecallerReportStats = async (userId, date) => {
  if (!userId) {
    throw new Error('userId is required');
  }
  return await telecallerReportModel.getTelecallerReportStats(userId, date);
};

 const fetchTelecallerDashoard = async(userId) => {
 
  if (!userId) {
    throw new Error('userId is required');
  }
  return await telecallerReportModel.getTelecallerDashboard(userId); 
};

module.exports = {
  fetchTelecallerReportStats,fetchTelecallerDashoard
};
