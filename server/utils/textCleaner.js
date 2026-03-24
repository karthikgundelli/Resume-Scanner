const cleanText = (text) => {
  return text
    .replace(/[^\w\s]/g, " ")  // remove symbols but keep spaces
    .replace(/\s+/g, " ")      // normalize spaces
    .toLowerCase()
    .trim();
};

module.exports = cleanText;