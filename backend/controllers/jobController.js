
const Job = require("../models/Job");

// Create a new job (Recruiter only)
const createJob = async (req, res) => {
  try {
    const {
      title,
      department,
      type,
      location,
      description,
    } = req.body;

    if (!title || !department || !type || !location || !description) {
      return res.status(400).json({
        message: "Please fill all required job details.",
      });
    }

    const job = await Job.create({
      recruiter: req.recruiterId,
      title,
      department,
      type,
      location,
      description,
    });

    res.status(201).json({
      message: "Job posted successfully!",
      job,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to post job.",
      error: error.message,
    });
  }
};

// Get jobs posted by logged-in recruiter
const getRecruiterJobs = async (req, res) => {
  try {
    const jobs = await Job.find({
      recruiter: req.recruiterId,
    }).sort({ createdAt: -1 });

    res.status(200).json({ jobs });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch recruiter jobs.",
      error: error.message,
    });
  }
};

// Get all active jobs (Student access)
const getActiveJobs = async (req, res) => {
  try {
    const jobs = await Job.find({
      status: "Active",
    })
      .populate("recruiter", "companyName")
      .sort({ createdAt: -1 });

    res.status(200).json({ jobs });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch active jobs.",
      error: error.message,
    });
  }
};

module.exports = {
  createJob,
  getRecruiterJobs,
  getActiveJobs,
};
