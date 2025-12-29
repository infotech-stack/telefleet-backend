const { successResponse, errorResponse } = require("../utils/responses");
const { fetchDashboardData, fetchAnalyticsData } = require("../services/adminDashboardService");

// Dashboard endpoint
const getDashboard = async (req, res) => {
  try {
    const data = await fetchDashboardData();
    successResponse(res, 200, data, "Dashboard data retrieved successfully");
  } catch (err) {
    console.error("Controller Error (Dashboard):", err);
    errorResponse(res, err.status || 500, err.message || "Failed to fetch dashboard data");
  }
};

// Analytics endpoint
// Analytics endpoint
const getAnalytics = async (req, res) => {
  try {
    const { dateRange, dateFrom, dateTo, telecaller } = req.query; // 🔹 telecaller is name now

    const data = await fetchAnalyticsData({
      dateRange,
      dateFrom,
      dateTo,
      telecaller: telecaller || null,
    });

    successResponse(res, 200, data, "Analytics data retrieved successfully");
  } catch (err) {
    console.error("Controller Error (Analytics):", err);
    errorResponse(res, err.status || 500, err.message || "Failed to fetch analytics data");
  }
};
module.exports = { getDashboard, getAnalytics };

