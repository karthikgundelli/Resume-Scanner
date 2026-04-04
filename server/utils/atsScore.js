function calculateATS(text, keywordSet) {
  let score = 0;
  const lower = text.toLowerCase();

  // Score: 2 points per matched JD keyword, up to 100 total
  keywordSet.forEach(k => {
    if (lower.includes(k)) score += 2;
  });

  // Bonus for important sections
  if (lower.includes("projects")) score += 8;
  if (lower.includes("skills")) score += 8;
  if (lower.includes("experience")) score += 8;
  if (lower.length > 800) score += 8;

  return Math.min(score, 100);
}
module.exports = calculateATS;