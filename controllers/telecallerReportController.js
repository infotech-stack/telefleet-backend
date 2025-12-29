const { successResponse, errorResponse } = require("../utils/responses");
const telecallerReportService = require("../services/telecallerReportService");

// �� Get telecaller report stats
const getTelecallerReportStats = async (req, res) => {
  try {
    const userId = parseInt(req.params.userId, 10);
    const { date } = req.query; // optional query param (YYYY-MM-DD)

    if (isNaN(userId)) {
      return errorResponse(res, 400, "Invalid userId");
    }
    const stats = await telecallerReportService.fetchTelecallerReportStats(userId,date);

    if (!stats) {
      return successResponse(res, 200, {}, "No stats found");
    }

    successResponse(res, 200, stats, "Telecaller report stats fetched successfully" );
  } catch (err) {
    errorResponse( res, err.status || 500, err.message || "Internal server error" );
  }
};

// �� Get telecaller dashboard stats
const getTelecallerDashboardStats = async (req, res) => {
  try {
    const userId = parseInt(req.params.userId);
    if (isNaN(userId)) {
      return errorResponse(res, 400, "Invalid userId");
    }
    const dashboardStats = await telecallerReportService.fetchTelecallerDashoard(userId);
    if (!dashboardStats) {
      return successResponse(res, 200, {}, "No dashboard stats found");
    }
    
    successResponse( res, 200, dashboardStats, "Telecaller dashboard stats fetched successfully" );
  } catch (err) {
    errorResponse( res, err.status || 500, err.message || "Internal server error" );
  }
};

module.exports = { getTelecallerReportStats, getTelecallerDashboardStats };
