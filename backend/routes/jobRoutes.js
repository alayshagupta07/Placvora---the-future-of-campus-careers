
const express = require("express");
const router = express.Router();

const {
  createJob,
  getRecruiterJobs,
  getActiveJobs,
} = require("../controllers/jobController");

const recruiterAuthMiddleware = require("../middleware/recruiterAuthMiddleware");

// Students: Get all active jobs
router.get("/active", getActiveJobs);

// Recruiters: Post a new job
router.post("/", recruiterAuthMiddleware, createJob);

// Recruiters: Get their own jobs
router.get("/", recruiterAuthMiddleware, getRecruiterJobs);

module.exports = router;
