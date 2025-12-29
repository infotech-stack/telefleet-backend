const express = require("express");
const router = express.Router();
const { indiaMartWebhookController } = require("../controllers/indiaMartLeadController");

// No auth → IndiaMART won’t send tokens
router.post("/indiamart-webhook", indiaMartWebhookController);

module.exports = router;
