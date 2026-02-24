// server/controllers/confession.controller.js
const bcrypt = require("bcryptjs");
const Confession = require("../models/Confession.model");
const { successResponse, errorResponse } = require("../utils/apiResponse");
const {
  createConfessionSchema,
  editConfessionSchema,
  deleteConfessionSchema,
  reactionSchema,
} = require("../validations/confession.validation");

// Helper: generate anonymous ID like #4821
const generateAnonId = () =>
  "#" + Math.floor(1000 + Math.random() * 9000);

// GET /api/confessions — get all visible confessions
const getAllConfessions = async (req, res) => {
  try {
    const confessions = await Confession.find({ isVisible: true })
      .sort({ createdAt: -1 })
      .select("-secretCode -userId"); // NEVER expose these
    return successResponse(res, 200, "Confessions fetched", confessions);
  } catch (err) {
    return errorResponse(res, 500, err.message);
  }
};

// POST /api/confessions — create (auth required)
const createConfession = async (req, res) => {
  const { error } = createConfessionSchema.validate(req.body);
  if (error) return errorResponse(res, 400, error.details[0].message);

  try {
    const { content, mood, secretCode } = req.body;
    const hashedCode = await bcrypt.hash(secretCode, 10);

    const confession = await Confession.create({
      content,
      mood,
      secretCode: hashedCode,
      userId: req.user._id,
      anonymousId: generateAnonId(),
    });

    // Don't send back the secretCode
    const { secretCode: _, userId: __, ...safeData } = confession.toObject();
    return successResponse(res, 201, "Confession posted", safeData);
  } catch (err) {
    return errorResponse(res, 500, err.message);
  }
};

// PATCH /api/confessions/:id — edit (auth + secret code required)
const editConfession = async (req, res) => {
  const { error } = editConfessionSchema.validate(req.body);
  if (error) return errorResponse(res, 400, error.details[0].message);

  try {
    const confession = await Confession.findById(req.params.id);
    if (!confession) return errorResponse(res, 404, "Confession not found");

    // Must be the owner
    if (confession.userId.toString() !== req.user._id.toString())
      return errorResponse(res, 403, "Not authorized");

    // Verify secret code
    const isMatch = await bcrypt.compare(req.body.secretCode, confession.secretCode);
    if (!isMatch) return errorResponse(res, 401, "Wrong secret code");

    confession.content = req.body.content;
    await confession.save();

    return successResponse(res, 200, "Confession updated", { content: confession.content });
  } catch (err) {
    return errorResponse(res, 500, err.message);
  }
};

// DELETE /api/confessions/:id — delete (auth + secret code required)
const deleteConfession = async (req, res) => {
  const { error } = deleteConfessionSchema.validate(req.body);
  if (error) return errorResponse(res, 400, error.details[0].message);

  try {
    const confession = await Confession.findById(req.params.id);
    if (!confession) return errorResponse(res, 404, "Confession not found");

    if (confession.userId.toString() !== req.user._id.toString())
      return errorResponse(res, 403, "Not authorized");

    const isMatch = await bcrypt.compare(req.body.secretCode, confession.secretCode);
    if (!isMatch) return errorResponse(res, 401, "Wrong secret code");

    await confession.deleteOne();
    return successResponse(res, 200, "Confession deleted");
  } catch (err) {
    return errorResponse(res, 500, err.message);
  }
};

// PATCH /api/confessions/:id/react — toggle reaction (no auth needed)
const reactToConfession = async (req, res) => {
  const { error } = reactionSchema.validate(req.body);
  if (error) return errorResponse(res, 400, error.details[0].message);

  try {
    const confession = await Confession.findById(req.params.id);
    if (!confession) return errorResponse(res, 404, "Confession not found");

    const { type } = req.body; // "like" | "love" | "laugh"
    confession.reactions[type] += 1;
    await confession.save();

    return successResponse(res, 200, "Reaction added", confession.reactions);
  } catch (err) {
    return errorResponse(res, 500, err.message);
  }
};

// PATCH /api/confessions/:id/save — save/unsave (auth required)
const saveConfession = async (req, res) => {
  try {
    const confession = await Confession.findById(req.params.id);
    if (!confession) return errorResponse(res, 404, "Confession not found");

    const userId = req.user._id;
    const alreadySaved = confession.savedBy.includes(userId);

    if (alreadySaved) {
      confession.savedBy = confession.savedBy.filter(
        (id) => id.toString() !== userId.toString()
      );
    } else {
      confession.savedBy.push(userId);
    }

    await confession.save();
    return successResponse(res, 200, alreadySaved ? "Unsaved" : "Saved", {
      saved: !alreadySaved,
    });
  } catch (err) {
    return errorResponse(res, 500, err.message);
  }
};

// GET /api/confessions/saved — get saved confessions (auth required)
const getSavedConfessions = async (req, res) => {
  try {
    const confessions = await Confession.find({
      savedBy: req.user._id,
      isVisible: true,
    })
      .sort({ createdAt: -1 })
      .select("-secretCode -userId");
    return successResponse(res, 200, "Saved confessions fetched", confessions);
  } catch (err) {
    return errorResponse(res, 500, err.message);
  }
};

// GET /api/confessions/mine — get user's own confessions (auth required)
const getMyConfessions = async (req, res) => {
  try {
    const confessions = await Confession.find({ userId: req.user._id })
      .sort({ createdAt: -1 })
      .select("-secretCode"); // hide code, but show userId since it's the owner
    return successResponse(res, 200, "Your confessions fetched", confessions);
  } catch (err) {
    return errorResponse(res, 500, err.message);
  }
};

module.exports = {
  getAllConfessions,
  createConfession,
  editConfession,
  deleteConfession,
  reactToConfession,
  saveConfession,
  getSavedConfessions,
  getMyConfessions,
};