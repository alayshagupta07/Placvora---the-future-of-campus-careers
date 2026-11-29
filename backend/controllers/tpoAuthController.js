
const TPO = require("../models/TPO");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// TPO REGISTER
const registerTPO = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "All fields are required.",
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 6 characters.",
      });
    }

    const normalizedEmail = email.toLowerCase().trim();

    const existingTPO = await TPO.findOne({
      email: normalizedEmail,
    });

    if (existingTPO) {
      return res.status(409).json({
        success: false,
        message: "TPO account already exists.",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const tpo = await TPO.create({
      name: name.trim(),
      email: normalizedEmail,
      password: hashedPassword,
    });

    return res.status(201).json({
      success: true,
      message: "TPO registered successfully.",
      tpo: {
        id: tpo._id,
        name: tpo.name,
        email: tpo.email,
      },
    });
  } catch (error) {
    console.error("TPO Registration Error:", error);

    return res.status(500).json({
      success: false,
      message: "TPO registration failed.",
    });
  }
};

// TPO LOGIN
const loginTPO = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required.",
      });
    }

    const normalizedEmail = email.toLowerCase().trim();

    const tpo = await TPO.findOne({
      email: normalizedEmail,
    });

    if (!tpo) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password.",
      });
    }

    const isMatch = await bcrypt.compare(
      password,
      tpo.password
    );

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password.",
      });
    }

    if (!process.env.JWT_SECRET) {
      throw new Error("JWT_SECRET is missing in environment variables.");
    }

    const token = jwt.sign(
      {
        id: tpo._id,
        role: "tpo",
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "7d",
      }
    );

    return res.status(200).json({
      success: true,
      message: "TPO login successful.",
      token,
      tpo: {
        id: tpo._id,
        name: tpo.name,
        email: tpo.email,
      },
    });
  } catch (error) {
    console.error("TPO Login Error:", error);

    return res.status(500).json({
      success: false,
      message: "TPO login failed.",
    });
  }
};

module.exports = {
  registerTPO,
  loginTPO,
};
