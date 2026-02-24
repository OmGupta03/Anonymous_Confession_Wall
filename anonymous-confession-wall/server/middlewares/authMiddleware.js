const jwt = require("jsonwebtoken");
const User = require("../models/User.model");
const { errorResponse } = require("../utils/apiResponse");

const protect = async (req, res, next) => {
  try {
    const token = req.cookies?.token;

    if (!token) {
      return errorResponse(res, 401, "Not authorized. Please login.");
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findById(decoded.id).select("-__v");

    if (!req.user) {
      return errorResponse(res, 401, "User not found. Please login again.");
    }

    next();
  } catch (error) {
    return errorResponse(res, 401, "Invalid or expired token. Please login.");
  }
};

module.exports = { protect };