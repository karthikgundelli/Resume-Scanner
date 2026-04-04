const extractText = require('../utils/extractText');
const { getKeywordsFromJD } = require('../utils/keywordMatcher');
const calculateATS = require('../utils/atsScore');
const getSuggestions = require('../utils/suggestions');

exports.analyzeResume = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: "No file uploaded" });
    if (!req.body.jobDesc) return res.status(400).json({ error: "No job description provided" });
    if (req.file.mimetype !== 'application/pdf') return res.status(400).json({ error: "Only PDF files are supported" });

    // Simple PDF header check
    const signature = req.file.buffer.slice(0, 4).toString();
    if (signature !== '%PDF') return res.status(400).json({ error: "This file is not a valid PDF. Please open and re-export as PDF." });

    let resumeText;
    try {
      resumeText = await extractText(req.file.buffer);
    } catch (err) {
      return res.status(400).json({
        error: "Cannot read this PDF. Please re-export your resume by 'Print to PDF' or use another file.",
      });
    }

    const { keywords, keywordSet } = getKeywordsFromJD(req.body.jobDesc);

    // Calculate ATS score
    const atsScore = calculateATS(resumeText, keywordSet);

    // Find missing keywords
    const foundWords = new Set();
    for (let k of keywordSet) {
      if (resumeText.toLowerCase().includes(k)) foundWords.add(k);
    }
    const missingKeywords = keywords.filter(k => !foundWords.has(k));

    // Suggestions
       const suggestions = getSuggestions(resumeText, missingKeywords);

    res.json({
      atsScore,
      missingKeywords,
      suggestions
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Unexpected server error. Try again." });
  }
};