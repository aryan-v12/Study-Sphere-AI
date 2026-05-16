const fs = require("fs");
const pdfParse = require("pdf-parse");

/**
 * Extracts text from an uploaded file based on its mime type.
 * @param {string} filePath - Absolute path to the file.
 * @param {string} mimeType - The mime type (e.g., application/pdf or text/plain).
 * @returns {Promise<string>} - Extracted plain text.
 */
const extractText = async (filePath, mimeType) => {
  try {
    if (mimeType === "application/pdf") {
      const dataBuffer = fs.readFileSync(filePath);
      const data = await pdfParse(dataBuffer);
      return data.text;
    } else if (mimeType === "text/plain") {
      return fs.readFileSync(filePath, "utf-8");
    } else {
      throw new Error("Unsupported file type for text extraction.");
    }
  } catch (error) {
    console.error(`Error extracting text from ${filePath}:`, error);
    throw new Error("Failed to extract text from file.");
  }
};

module.exports = { extractText };
