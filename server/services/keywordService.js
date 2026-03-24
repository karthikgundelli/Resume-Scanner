const stopwords = ["the","is","and","a","to","of","in","for","on","with","as","by","an","be"];

const extractKeywords = (text) => {
  return [...new Set(
    text
      .split(/\s+/) // split properly by spaces
      .map(word => word.trim())
      .filter(word => word.length > 2 && !stopwords.includes(word))
  )];
};

module.exports = extractKeywords;