// routes/roleRoutes.js
const express = require("express");
const router = express.Router();
const { authenticate, authorize } = require("../middleware/auth");
const { getRoles } = require("../controllers/roleController");

// GET /api/roles (admin, supervisor, telecaller)
router.get("/", authenticate, authorize(["admin", "supervisor", "telecaller"]), getRoles);

module.exports = router;
