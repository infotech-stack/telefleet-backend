const express = require("express");
const router = express.Router();
const { authenticate, authorize } = require("../middleware/auth");
const {
  createCallLog,
  getCallLogsByLead,
  getAllCallLogs,
  getCallLogsByTelecaller,
} = require("../controllers/callLogController");

// Add call log
router.post("/add", authenticate, authorize(["admin", "telecaller", "superadmin"]), createCallLog);

// Lead-wise logs
router.get("/:leadId", authenticate, authorize(["admin", "telecaller", "supervisor"]), getCallLogsByLead);

// All logs (admin/supervisor)
router.get("/", authenticate, authorize(["admin", "supervisor"]), getAllCallLogs);

// Telecaller-wise logs
router.get("/telecaller/:telecallerId", authenticate, authorize(["admin", "telecaller", "supervisor"]), getCallLogsByTelecaller);

module.exports = router;
