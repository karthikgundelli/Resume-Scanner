const STOPWORDS = [
  "the","and","in","of","to","a","is","for","on","with","at","by","an","be","as","from",
  "that","will","this","are","our","we","or","you","your","have","has","it","but","can",
  "about","should","if","us","they","their","job","role","who"
];
const TECH_KEYWORDS = require('../data/techKeywords');

function normalize(str) {
  // "node.js" => "nodejs", "material ui" => "materialui"
  return str.replace(/[.\-#\/\s]/g, '').toLowerCase();
}

function getKeywordsFromJD(jd) {
  let words = jd
    .toLowerCase()
    .replace(/[^a-z0-9.\-#\/\+\s]/g, " ") // allow ".#-/+" for skill names
    .split(/\s+/)
    .filter(w => w.length > 1 && !STOPWORDS.includes(w));
  
  let foundSkills = [];
  for (let w of words) {
    for (let skill of TECH_KEYWORDS) {
      if (
        normalize(w) === normalize(skill) ||
        normalize(skill).includes(normalize(w))
      ) {
        foundSkills.push(skill);
        break;
      }
    }
  }
  foundSkills = Array.from(new Set(foundSkills));
  return {
    keywords: foundSkills,
    keywordSet: new Set(foundSkills)
  };
}

module.exports = { getKeywordsFromJD };