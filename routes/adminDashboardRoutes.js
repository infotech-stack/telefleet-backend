const express = require("express");
const router = express.Router();
const { authenticate, authorize } = require("../middleware/auth");
const { getDashboard, getAnalytics } = require("../controllers/adminDashboardController");

// Dashboard (admin/supervisor only)
router.get("/dashboard", authenticate, authorize(["admin", "supervisor"]), getDashboard);

// Analytics (admin/supervisor only)
router.get("/analytics", authenticate, authorize(["admin", "supervisor"]), getAnalytics);

module.exports = router;
