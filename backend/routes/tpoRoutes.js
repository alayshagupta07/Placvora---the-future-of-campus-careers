
const express = require("express");
const router = express.Router();

const { getTpoOverview } = require("../controllers/tpoController");
const tpoAuthMiddleware = require("../middleware/tpoAuthMiddleware");

// Protected TPO dashboard API
router.get("/overview", tpoAuthMiddleware, getTpoOverview);

module.exports = router;
