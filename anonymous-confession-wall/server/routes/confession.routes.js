// server/routes/confession.routes.js
const express = require("express");
const router = express.Router();
const { protect } = require("../middlewares/authMiddleware");
const {
  getAllConfessions,
  createConfession,
  editConfession,
  deleteConfession,
  reactToConfession,
  saveConfession,
  getSavedConfessions,
  getMyConfessions,
} = require("../controllers/confession.controller");

router.get("/",          getAllConfessions);               // public
router.get("/saved",     protect, getSavedConfessions);   // auth
router.get("/mine",      protect, getMyConfessions);      // auth
router.post("/",         protect, createConfession);      // auth
router.patch("/:id",     protect, editConfession);        // auth + secret
router.delete("/:id",    protect, deleteConfession);      // auth + secret
router.patch("/:id/react", reactToConfession);            // public
router.patch("/:id/save",  protect, saveConfession);      // auth

module.exports = router;