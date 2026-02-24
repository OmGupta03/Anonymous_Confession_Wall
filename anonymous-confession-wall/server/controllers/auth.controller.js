const generateToken = require("../utils/generateToken");
const { successResponse, errorResponse } = require("../utils/apiResponse");

// @desc   Handle Google OAuth callback
// @route  GET /api/auth/google/callback
const googleCallback = async (req, res) => {
  try {
    const token = generateToken(req.user._id);

    // Send token via cookie
    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });

    // Redirect to frontend
    res.redirect(`${process.env.CLIENT_URL}/`);
  } catch (error) {
    res.redirect(`${process.env.CLIENT_URL}/login?error=oauth_failed`);
  }
};

// @desc   Get logged in user profile
// @route  GET /api/auth/me
const getMe = async (req, res) => {
  return successResponse(res, 200, "User fetched successfully", req.user);
};

// @desc   Logout user
// @route  GET /api/auth/logout
const logout = async (req, res) => {
  res.clearCookie("token");
  return successResponse(res, 200, "Logged out successfully");
};

module.exports = { googleCallback, getMe, logout };