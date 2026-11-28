
const express = require("express");
const router = express.Router();

const {
  registerStudent,
  loginStudent,
  getStudentProfile,
} = require("../controllers/authController");

const authMiddleware = require("../middleware/authMiddleware");

// Register
router.post("/register", registerStudent);

// Login
router.post("/login", loginStudent);

// Student profile (protected route)
router.get("/profile", authMiddleware, getStudentProfile);

module.exports = router;
