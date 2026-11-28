
const express = require("express");
const router = express.Router();

const {
  scheduleInterview,
  getStudentInterviews,
  getRecruiterInterviews,
} = require("../controllers/interviewController");

const authMiddleware = require("../middleware/authMiddleware");
const recruiterAuthMiddleware = require("../middleware/recruiterAuthMiddleware");

// Student: View interviews
router.get("/my", authMiddleware, getStudentInterviews);

// Recruiter: View scheduled interviews
router.get("/recruiter", recruiterAuthMiddleware, getRecruiterInterviews);

// Recruiter: Schedule interview
router.post(
  "/:applicationId",
  recruiterAuthMiddleware,
  scheduleInterview
);

module.exports = router;
