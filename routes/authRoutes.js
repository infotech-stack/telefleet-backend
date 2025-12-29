const express = require("express");
const router = express.Router();
const { authenticate } = require("../middleware/auth");
const { login, logout } = require("../controllers/authController");

// Login (no auth needed)
router.post("/login", login);

// Logout (requires auth)
router.post("/logout", authenticate, logout);

module.exports = router;
