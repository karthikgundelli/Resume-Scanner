const mongoose = require("mongoose");

const ResumeSchema = new mongoose.Schema({
  resumeText: String,
  jobDescription: String,
  score: Number,
  matchedKeywords: [String],
  missingKeywords: [String],
  suggestions: [String],
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Resume", ResumeSchema);