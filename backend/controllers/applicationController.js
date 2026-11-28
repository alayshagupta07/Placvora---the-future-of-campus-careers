
const Application = require("../models/Application");
const Job = require("../models/Job");

// Student applies for a job
const applyForJob = async (req, res) => {
  try {
    const { jobId } = req.params;
    const studentId = req.studentId;

    const job = await Job.findOne({
      _id: jobId,
      status: "Active",
    });

    if (!job) {
      return res.status(404).json({
        message: "This job is no longer available.",
      });
    }

    const existingApplication = await Application.findOne({
      job: jobId,
      student: studentId,
    });

    if (existingApplication) {
      return res.status(409).json({
        message: "You have already applied for this job.",
      });
    }

    const application = await Application.create({
      job: jobId,
      student: studentId,
    });

    return res.status(201).json({
      message: "Application submitted successfully!",
      application,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to submit application.",
      error: error.message,
    });
  }
};

// Student views their applications
const getStudentApplications = async (req, res) => {
  try {
    const applications = await Application.find({
      student: req.studentId,
    })
      .populate("job", "title companyName department location type")
      .sort({ createdAt: -1 });

    return res.status(200).json({ applications });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to fetch applications.",
      error: error.message,
    });
  }
};

// Recruiter views applications for their jobs
const getRecruiterApplicants = async (req, res) => {
  try {
    const recruiterJobs = await Job.find({
      recruiter: req.recruiterId,
    }).select("_id");

    const jobIds = recruiterJobs.map((job) => job._id);

    const applications = await Application.find({
      job: { $in: jobIds },
    })
      .populate("student", "name email course")
      .populate("job", "title department location type")
      .sort({ createdAt: -1 });

    return res.status(200).json({ applications });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to fetch applicants.",
      error: error.message,
    });
  }
};

// Recruiter updates application status
const updateApplicationStatus = async (req, res) => {
  try {
    const { applicationId } = req.params;
    const { status } = req.body;

    if (!["Shortlisted", "Rejected", "Pending"].includes(status)) {
      return res.status(400).json({
        message: "Invalid application status.",
      });
    }

    const recruiterJobs = await Job.find({
      recruiter: req.recruiterId,
    }).select("_id");

    const jobIds = recruiterJobs.map((job) => job._id);

    const application = await Application.findOne({
      _id: applicationId,
      job: { $in: jobIds },
    });

    if (!application) {
      return res.status(404).json({
        message: "Application not found.",
      });
    }

    application.status = status;
    await application.save();

    return res.status(200).json({
      message: "Application status updated successfully!",
      application,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to update application status.",
      error: error.message,
    });
  }
};

module.exports = {
  applyForJob,
  getStudentApplications,
  getRecruiterApplicants,
  updateApplicationStatus,
};
