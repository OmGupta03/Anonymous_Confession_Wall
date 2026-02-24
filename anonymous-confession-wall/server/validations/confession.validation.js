// server/validations/confession.validation.js
const Joi = require("joi");

const MOODS = ["Love", "Anxiety", "Funny", "Regret", "Heavy"];
const REACTIONS = ["like", "love", "laugh"];

const createConfessionSchema = Joi.object({
  content:    Joi.string().min(5).max(500).required(),
  mood:       Joi.string().valid(...MOODS).required(),
  secretCode: Joi.string().min(4).max(20).required(),
});

const editConfessionSchema = Joi.object({
  content:    Joi.string().min(5).max(500).required(),
  secretCode: Joi.string().min(4).max(20).required(),
});

const deleteConfessionSchema = Joi.object({
  secretCode: Joi.string().min(4).max(20).required(),
});

const reactionSchema = Joi.object({
  type: Joi.string().valid(...REACTIONS).required(),
});

module.exports = {
  createConfessionSchema,
  editConfessionSchema,
  deleteConfessionSchema,
  reactionSchema,
};