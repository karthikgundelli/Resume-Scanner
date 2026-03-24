const parseResume = require("../services/parserService");
const extractKeywords = require("../services/keywordService");
const calculateATS = require("../services/atsService");
const generateSuggestions = require("../services/aiService");
const cleanText = require("../utils/textCleaner");
const Resume = require("../models/Resume");
const fs = require("fs");

const analyzeResume = async (req, res) => {
  try {
    const file = req.file;
    const jobDescription = req.body.jobDescription;

    if (!file || !jobDescription) {
      return res.status(400).json({ message: "Missing data" });
    }

    // Parse resume
    let resumeText = await parseResume(file.path);

    // Clean text
    resumeText = cleanText(resumeText);
    const cleanedJD = cleanText(jobDescription);

    // Extract keywords
    const keywords = extractKeywords(cleanedJD);

    // ATS Score
    const { score, matchedKeywords, missingKeywords } =
      calculateATS(resumeText, keywords);

    // Suggestions
    const suggestions = await generateSuggestions(resumeText, jobDescription);
    // Save to DB
    const saved = await Resume.create({
      resumeText,
      jobDescription,
      score,
      matchedKeywords,
      missingKeywords,
      suggestions,
    });

    // Delete uploaded file after processing
    fs.unlinkSync(file.path);

    res.json({
      score,
      matchedKeywords,
      missingKeywords,
      suggestions,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server Error" });
  }
};

module.exports = { analyzeResume };