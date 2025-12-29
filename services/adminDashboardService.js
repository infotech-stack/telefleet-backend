const { getDashboardData, getAdminAnalytics } = require("../models/adminDashboardModel");

// Dashboard service
const fetchDashboardData = async () => {
  try {
    return await getDashboardData();
  } catch (err) {
    console.error("Service Error (Dashboard):", err);
    throw new Error("Error fetching dashboard data");
  }
};

// Analytics service
const fetchAnalyticsData = async ({ dateRange, dateFrom, dateTo, telecaller }) => {
  try {
    const range = dateRange || null;
    const from = dateFrom || null;
    const to = dateTo || null;
    const telecallerName = telecaller || null; // 🔹 pass name, not ID

    return await getAdminAnalytics(range, from, to, telecallerName);
  } catch (err) {
    console.error("Service Error (Analytics):", err);
    throw new Error("Error fetching analytics data");
  }
};

module.exports = { fetchDashboardData, fetchAnalyticsData };
