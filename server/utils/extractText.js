const pdfParse = require('pdf-parse');
const extractText = async (buf) => {
  const data = await pdfParse(buf);
  return data.text;
};
module.exports = extractText;