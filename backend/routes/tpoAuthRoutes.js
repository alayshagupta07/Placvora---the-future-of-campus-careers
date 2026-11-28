
const express = require("express");
const router = express.Router();

const {
  loginTPO,
} = require("../controllers/tpoAuthController");

// TPO Login
router.post("/login", loginTPO);

module.exports = router;
