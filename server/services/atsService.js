const calculateATS = (resumeText, keywords) => {
  let matched = [];

  keywords.forEach((word) => {
    if (resumeText.includes(word)) {
      matched.push(word);
    }
  });

  const uniqueMatched = [...new Set(matched)];
  const missing = keywords.filter((k) => !uniqueMatched.includes(k));

  const score = Math.round((uniqueMatched.length / keywords.length) * 100);

  return {
    score,
    matchedKeywords: uniqueMatched,
    missingKeywords: missing,
  };
};

module.exports = calculateATS;