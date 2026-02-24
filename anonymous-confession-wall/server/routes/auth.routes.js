const express = require("express");
const router = express.Router();
const passport = require("passport");
const { protect } = require("../middlewares/authMiddleware");
const { googleCallback, getMe, logout } = require("../controllers/auth.controller");

// Google login
router.get(
  "/google",
  passport.authenticate("google", {
    scope: ["profile", "email"],
    prompt: "select_account",
  })
);

// Callback
router.get(
  "/google/callback",
  passport.authenticate("google", {
    failureRedirect: "/",
    session: true, // FIXED
  }),
  googleCallback
);

// User - protected route
router.get("/me", protect, getMe);

// Logout - protected route
router.get("/logout", protect, logout);

module.exports = router;
