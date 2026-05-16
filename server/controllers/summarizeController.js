const Material = require("../models/Material");
const Summary = require("../models/Summary");
const { callGroq, chunkText } = require("../services/groqService");

const summarizeMaterial = async (req, res) => {
  try {
    const { materialId, detailLevel = "detailed" } = req.body;

    // 1. Check if a summary already exists in DB (Cache layer)
    const existingSummary = await Summary.findOne({ materialId, userId: req.user._id, detailLevel });
    if (existingSummary) {
      return res.status(200).json({ success: true, summary: existingSummary });
    }

    // 2. Fetch the material
    const material = await Material.findOne({ _id: materialId, userId: req.user._id });
    if (!material) {
      return res.status(404).json({ success: false, message: "Material not found." });
    }
    if (!material.extractedText) {
      return res.status(400).json({ success: false, message: "Material has no extracted text." });
    }

    // 3. Chunk text if it's too large (take first chunk for simplicity in this demo to avoid massive token costs)
    const chunks = chunkText(material.extractedText, 15000);
    const textToSummarize = chunks[0]; 

    // 4. Build prompt
    const systemPrompt = "You are an expert academic summarizer. Your goal is to extract key concepts, definitions, and main ideas from the provided text.";
    const userPrompt = `
      Detail Level: ${detailLevel}
      Please summarize the following text appropriately:
      
      TEXT:
      ${textToSummarize}
    `;

    // 5. Call Groq
    const summaryContent = await callGroq(userPrompt, systemPrompt);

    // 6. Save to DB
    const summary = await Summary.create({
      userId: req.user._id,
      materialId: material._id,
      content: summaryContent,
      detailLevel
    });

    res.status(201).json({ success: true, summary });
  } catch (error) {
    console.error("Summarize Error:", error);
    res.status(500).json({ success: false, message: "Failed to generate summary." });
  }
};

module.exports = { summarizeMaterial };
