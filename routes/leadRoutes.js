const express = require("express");
const router = express.Router();
const { authenticate, authorize } = require("../middleware/auth");
const {
  fetchLeadsController,
  getAllLeadsController,
  getLeadsByTelecallerIdController,
  indiaMartWebhookController,
  reassignLeadController
} = require("../controllers/indiaMartLeadController");


// Existing routes
router.get("/fetch", authenticate, authorize(["admin","supervisor"]), fetchLeadsController);
router.post("/indiamart-webhook", indiaMartWebhookController);
router.get("/all", authenticate, authorize(["admin","supervisor"]), getAllLeadsController);
router.get("/telecaller/:userId", getLeadsByTelecallerIdController);

// 🔹 New route: POST /api/leads/reassign
router.post("/reassign", authenticate, authorize(["admin","supervisor"]), reassignLeadController);

module.exports = router;
