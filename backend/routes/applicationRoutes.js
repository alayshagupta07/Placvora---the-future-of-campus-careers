
const express = require("express");
const router = express.Router();

const {
  applyForJob,
  getStudentApplications,
  getRecruiterApplicants,
  updateApplicationStatus,
} = require("../controllers/applicationController");

const authMiddleware = require("../middleware/authMiddleware");
const recruiterAuthMiddleware = require("../middleware/recruiterAuthMiddleware");

// Student routes
router.post("/:jobId", authMiddleware, applyForJob);
router.get("/my", authMiddleware, getStudentApplications);

// Recruiter routes
router.get("/recruiter", recruiterAuthMiddleware, getRecruiterApplicants);
router.patch(
  "/:applicationId/status",
  recruiterAuthMiddleware,
  updateApplicationStatus
);

module.exports = router;
