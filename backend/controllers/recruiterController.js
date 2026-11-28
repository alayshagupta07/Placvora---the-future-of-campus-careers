
const Recruiter = require("../models/Recruiter");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// REGISTER RECRUITER
exports.registerRecruiter = async (req, res) => {
  try {
    const {
      recruiterName,
      companyName,
      email,
      password,
      companyWebsite,
      industry,
    } = req.body;

    if (!recruiterName || !companyName || !email || !password) {
      return res.status(400).json({
        message: "Please fill all required fields.",
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        message: "Password must be at least 6 characters.",
      });
    }

    const existingRecruiter = await Recruiter.findOne({
      email: email.toLowerCase(),
    });

    if (existingRecruiter) {
      return res.status(409).json({
        message: "An account with this email already exists.",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const recruiter = await Recruiter.create({
      recruiterName,
      companyName,
      email,
      password: hashedPassword,
      companyWebsite,
      industry,
    });

    const token = jwt.sign(
      { id: recruiter._id, role: "recruiter" },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.status(201).json({
      message: "Recruiter account created successfully!",
      token,
      recruiter: {
        id: recruiter._id,
        recruiterName: recruiter.recruiterName,
        companyName: recruiter.companyName,
        email: recruiter.email,
      },
    });
  } catch (error) {
    res.status(500).json({
      message: "Registration failed.",
      error: error.message,
    });
  }
};

// LOGIN RECRUITER
exports.loginRecruiter = async (req, res) => {
  try {
    const { email, password } = req.body;

    const recruiter = await Recruiter.findOne({
      email: email?.toLowerCase(),
    });

    if (!recruiter) {
      return res.status(401).json({
        message: "Invalid email or password.",
      });
    }

    const isMatch = await bcrypt.compare(
      password,
      recruiter.password
    );

    if (!isMatch) {
      return res.status(401).json({
        message: "Invalid email or password.",
      });
    }

    const token = jwt.sign(
      { id: recruiter._id, role: "recruiter" },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.json({
      message: "Login successful!",
      token,
      recruiter: {
        id: recruiter._id,
        recruiterName: recruiter.recruiterName,
        companyName: recruiter.companyName,
        email: recruiter.email,
      },
    });
  } catch (error) {
    res.status(500).json({
      message: "Login failed.",
      error: error.message,
    });
  }
};
