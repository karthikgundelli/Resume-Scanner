module.exports = function getSuggestions(text, missingKeywords = []) {
  let s = [];

  const lower = text.toLowerCase();

  // Section-based suggestions
  if (!lower.includes("projects")) s.push("Add a 'Projects' section for more impact.");
  if (!lower.includes("skills")) s.push("Don't forget to mention your key skills.");
  if (!lower.includes("experience")) s.push("Highlight your experience, internships, or work history.");
  if (text.length < 600) s.push("Consider adding more detail to your resume (aim for at least one full page).");

  // Skills-based suggestions
  for (let k of missingKeywords) {
    s.push(`Include the skill "${k}" in your resume, as this is required by the job description.`);
  }

  return s;
};