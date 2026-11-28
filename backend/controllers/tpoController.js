
const Student = require("../models/Student");
const Recruiter = require("../models/Recruiter");
const Job = require("../models/Job");
const Application = require("../models/Application");
const Interview = require("../models/Interview");

const getTpoOverview = async (req, res) => {
  try {
    const [
      totalStudents,
      totalRecruiters,
      activeJobs,
      totalApplications,
      scheduledInterviews,
      students,
      recruiters,
      jobs,
      interviews,
      recentApplications,
    ] = await Promise.all([
      Student.countDocuments(),
      Recruiter.countDocuments(),
      Job.countDocuments({ status: "Active" }),
      Application.countDocuments(),
      Interview.countDocuments({ status: "Scheduled" }),

      Student.find().select("name email course skills createdAt").sort({ createdAt: -1 }),

      Recruiter.find().select("recruiterName companyName email industry companyWebsite"),

      Job.find()
        .populate("recruiter", "companyName recruiterName")
        .sort({ createdAt: -1 }),

      Interview.find()
        .populate("student", "name email course")
        .populate("recruiter", "companyName")
        .populate({
          path: "application",
          populate: {
            path: "job",
            select: "title department location type",
          },
        })
        .sort({ date: 1 }),

      Application.find()
        .populate("student", "name email course")
        .populate("job", "title department location type recruiter")
        .sort({ createdAt: -1 })
        .limit(10),
    ]);

    res.status(200).json({
      success: true,

      stats: {
        totalStudents,
        totalRecruiters,
        activeJobs,
        totalApplications,
        scheduledInterviews,
      },

      students,
      recruiters,
      jobs,
      interviews,
      recentApplications,
    });
  } catch (error) {
    console.error("TPO Overview Error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to fetch TPO dashboard data.",
      error: error.message,
    });
  }
};

module.exports = { getTpoOverview };
