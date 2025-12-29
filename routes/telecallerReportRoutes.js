const express = require("express");
const router = express.Router();
const { authenticate, authorize } = require("../middleware/auth");
const {getTelecallerReportStats,getTelecallerDashboardStats} = require("../controllers/telecallerReportController");

// GET /api/reports/telecaller/:userId?date=YYYY-MM-DD (telecaller only)
router.get("/:userId", authenticate, authorize(["telecaller"]),getTelecallerReportStats);

// GET /api/reports/telecaller/dashboard/:userId (telecaller only)
router.get("/dashboard/:userId", authenticate, authorize(["telecaller"]),getTelecallerDashboardStats);

module.exports = router;
