// routes/lutRoutes.js
const express = require("express");
const router = express.Router();
const { authenticate, authorize } = require("../middleware/auth");
const lutController = require("../controllers/lutController");

// GET /api/lut (admin, supervisor, telecaller)
router.get("/", authenticate, authorize(["admin", "supervisor", "telecaller"]), lutController.getAllLookups);

module.exports = router;
