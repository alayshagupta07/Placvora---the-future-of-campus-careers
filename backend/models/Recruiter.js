
const mongoose = require("mongoose");

const recruiterSchema = new mongoose.Schema(
  {
    recruiterName: {
      type: String,
      required: true,
      trim: true,
    },
    companyName: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: true,
    },
    companyWebsite: {
      type: String,
      default: "",
    },
    industry: {
      type: String,
      default: "",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Recruiter", recruiterSchema);
