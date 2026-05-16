const Material = require("../models/Material");
const QuestionSet = require("../models/QuestionSet");
const { callGroq, chunkText } = require("../services/groqService");

const generateQuestions = async (req, res) => {
  try {
    const { materialId, qType = "mcq", count = 5, difficulty = "medium" } = req.body;

    // Fetch the material
    const material = await Material.findOne({ _id: materialId, userId: req.user._id });
    if (!material) return res.status(404).json({ success: false, message: "Material not found." });

    // Use a slice of text to prevent exceeding context window
    const chunks = chunkText(material.extractedText, 15000);
    const textContext = chunks[0];

    const systemPrompt = "You are an expert educator. Generate highly accurate, academic questions based ONLY on the provided text. You must return valid JSON.";
    
    let userPrompt = `
      Create exactly ${count} questions of type '${qType}' at a '${difficulty}' difficulty level based on the text below.
      
      TEXT:
      ${textContext}
    `;

    if (qType === "mcq") {
      userPrompt += `
      Format your response EXACTLY as a JSON array of objects like this:
      [
        {
          "questionText": "What is...?",
          "options": ["A", "B", "C", "D"],
          "correctAnswer": "A",
          "explanation": "Because..."
        }
      ]`;
    } else {
      userPrompt += `
      Format your response EXACTLY as a JSON array of objects like this:
      [
        {
          "questionText": "Define...?",
          "correctAnswer": "Definition is...",
          "explanation": "Because..."
        }
      ]`;
    }

    // Request JSON object format from Groq
    const rawResponse = await callGroq(userPrompt, systemPrompt, "llama-3.3-70b-versatile", "json_object");
    
    let parsedData = [];
    try {
        // Groq sometimes wraps array in an object when JSON mode is enforced
        const json = JSON.parse(rawResponse);
        if (Array.isArray(json)) parsedData = json;
        else if (json.questions && Array.isArray(json.questions)) parsedData = json.questions;
        else parsedData = Object.values(json)[0];
    } catch(e) {
        console.error("JSON parse failed on Groq response:", rawResponse);
        return res.status(500).json({ success: false, message: "AI returned malformed data." });
    }

    const questionSet = await QuestionSet.create({
      userId: req.user._id,
      materialId: material._id,
      type: qType,
      difficulty,
      questions: parsedData
    });

    res.status(201).json({ success: true, questionSet });
  } catch (error) {
    console.error("Generate Questions Error:", error);
    res.status(500).json({ success: false, message: "Failed to generate questions." });
  }
};

module.exports = { generateQuestions };
