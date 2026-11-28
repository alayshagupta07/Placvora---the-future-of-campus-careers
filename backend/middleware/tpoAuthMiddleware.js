
const jwt = require("jsonwebtoken");

const tpoAuthMiddleware = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        success: false,
        message: "Access denied. Please login as TPO.",
      });
    }

    const token = authHeader.split(" ")[1];

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    if (decoded.role !== "tpo") {
      return res.status(403).json({
        success: false,
        message: "TPO access only.",
      });
    }

    req.tpoId = decoded.id;
    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired TPO token.",
    });
  }
};

module.exports = tpoAuthMiddleware;
