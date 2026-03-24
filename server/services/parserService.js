const pdfParse = require("pdf-parse");
const mammoth = require("mammoth");
const fs = require("fs");

const extractText = async (filePath) => {
  try {
    const ext = filePath.split(".").pop().toLowerCase();

    if (ext === "pdf") {
      const dataBuffer = fs.readFileSync(filePath);
      const data = await pdfParse(dataBuffer);
      return data.text;
    }

    if (ext === "docx") {
      const result = await mammoth.extractRawText({ path: filePath });
      return result.value;
    }

    return "";
  } catch (err) {
    console.error("Parser Error:", err);
    return "";
  }
};

module.exports = extractText;