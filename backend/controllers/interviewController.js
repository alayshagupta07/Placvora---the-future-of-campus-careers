
const Interview = require("../models/Interview");
const Application = require("../models/Application");
const Job = require("../models/Job");

// Recruiter schedules an interview
const scheduleInterview = async (req, res) => {
  try {
    const { applicationId } = req.params;
    const { date, time, mode, meetingLink, location } = req.body;

    if (!date || !time) {
      return res.status(400).json({
        success: false,
        message: "Interview date and time are required.",
      });
    }

    const application = await Application.findById(applicationId);

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Application not found.",
      });
    }

    const job = await Job.findOne({
      _id: application.job,
      recruiter: req.recruiterId,
    });

    if (!job) {
      return res.status(403).json({
        success: false,
        message: "You cannot schedule an interview for this application.",
      });
    }

    const interview = await Interview.create({
      application: application._id,
      recruiter: req.recruiterId,
      student: application.student,
      date,
      time,
      mode: mode || "Online",
      meetingLink: meetingLink || "",
      location: location || "",
    });

    const populatedInterview = await Interview.findById(interview._id)
      .populate("student", "name email course")
      .populate("recruiter", "companyName")
      .populate({
        path: "application",
        populate: {
          path: "job",
          select: "title department location type",
        },
      });

    return res.status(201).json({
      success: true,
      message: "Interview scheduled successfully!",
      interview: populatedInterview,
    });
  } catch (error) {
    console.error("Schedule Interview Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to schedule interview.",
      error: error.message,
    });
  }
};

// Student views their interviews
const getStudentInterviews = async (req, res) => {
  try {
    const interviews = await Interview.find({
      student: req.studentId,
    })
      .populate("student", "name email course")
      .populate("recruiter", "companyName")
      .populate({
        path: "application",
        populate: {
          path: "job",
          select: "title department location type",
        },
      })
      .sort({ date: 1 });

    return res.status(200).json({
      success: true,
      interviews,
    });
  } catch (error) {
    console.error("Student Interviews Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch interviews.",
      error: error.message,
    });
  }
};

// Recruiter views their scheduled interviews
const getRecruiterInterviews = async (req, res) => {
  try {
    const interviews = await Interview.find({
      recruiter: req.recruiterId,
    })
      .populate("student", "name email course")
      .populate("recruiter", "companyName")
      .populate({
        path: "application",
        populate: {
          path: "job",
          select: "title department location type",
        },
      })
      .sort({ date: 1 });

    return res.status(200).json({
      success: true,
      interviews,
    });
  } catch (error) {
    console.error("Recruiter Interviews Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch interviews.",
      error: error.message,
    });
  }
};

module.exports = {
  scheduleInterview,
  getStudentInterviews,
  getRecruiterInterviews,
};
