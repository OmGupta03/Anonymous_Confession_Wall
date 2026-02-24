// server/models/Confession.model.js
const mongoose = require("mongoose");

const confessionSchema = new mongoose.Schema(
  {
    content: {
      type: String,
      required: [true, "Content is required"],
      trim: true,
      minlength: [5, "Min 5 characters"],
      maxlength: [500, "Max 500 characters"],
    },
    userId: {
      // which Google user posted it (stored, never shown publicly)
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    anonymousId: {
      // the public-facing ID like #7741
      type: String,
      required: true,
    },
    secretCode: {
      // hashed — for edit/delete verification
      type: String,
      required: true,
    },
    mood: {
      type: String,
      enum: ["Love", "Anxiety", "Funny", "Regret", "Heavy"],
      default: "Anxiety",
    },
    reactions: {
      like:  { type: Number, default: 0 },
      love:  { type: Number, default: 0 },
      laugh: { type: Number, default: 0 },
    },
    savedBy: [
      // array of userIds who saved this post
      { type: mongoose.Schema.Types.ObjectId, ref: "User" }
    ],
    isVisible: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Confession", confessionSchema);