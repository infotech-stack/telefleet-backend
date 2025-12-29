const express = require("express");
const router = express.Router();
const { authenticate, authorize } = require("../middleware/auth");
const {
  sendMessage,
  getMessages,
  getMyMessages,
  getMessageById,
  deleteMyMessage,
} = require("../controllers/telecallerMessageController");

// Telecaller sends message
router.post("/send", authenticate, authorize(["telecaller"]), sendMessage);

// Admin fetches all messages
router.get("/", authenticate, authorize(["admin", "supervisor"]), getMessages);

// Telecaller fetches all their messages
router.get("/all", authenticate, authorize(["telecaller"]), getMyMessages);

// Telecaller fetches specific message (must belong to them)
router.get("/byId/:id", authenticate, authorize(["telecaller"]), getMessageById);

// Telecaller deletes their message
router.delete("/delete/:id", authenticate, authorize(["telecaller"]), deleteMyMessage);

module.exports = router;

