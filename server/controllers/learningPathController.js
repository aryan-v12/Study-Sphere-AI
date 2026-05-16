const Material = require("../models/Material");
const LearningPath = require("../models/LearningPath");
const { callGroq, chunkText } = require("../services/groqService");

const generateLearningPath = async (req, res) => {
  try {
    const { materialId, goal = "Master this document" } = req.body;

    const material = await Material.findOne({ _id: materialId, userId: req.user._id });
    if (!material) return res.status(404).json({ success: false, message: "Material not found." });

    const chunks = chunkText(material.extractedText, 15000);
    const textContext = chunks[0];

    const systemPrompt = "You are a master curriculum designer. Given a study document and a user's goal, generate a step-by-step learning path. Return valid JSON.";
    
    const userPrompt = `
      User Goal: ${goal}
      
      Based on the text below, create a structured learning path with 3 to 6 logical steps.
      Format your response EXACTLY as a JSON object containing a "steps" array like this:
      {
        "steps": [
          {
            "title": "Topic Name",
            "description": "What to study...",
            "estimatedMinutes": 30
          }
        ]
      }
      
      TEXT:
      ${textContext}
    `;

    const rawResponse = await callGroq(userPrompt, systemPrompt, "llama-3.3-70b-versatile", "json_object");
    
    let steps = [];
    try {
        const json = JSON.parse(rawResponse);
        steps = json.steps || Object.values(json)[0] || [];
    } catch(e) {
        console.error("JSON parse failed on Groq response:", rawResponse);
        return res.status(500).json({ success: false, message: "AI returned malformed data." });
    }

    const learningPath = await LearningPath.create({
      userId: req.user._id,
      materialId: material._id,
      goal,
      steps
    });

    res.status(201).json({ 
      success: true, 
      path: {
        roadmap: learningPath.steps.map(s => `${s.title}: ${s.description}`).join('\n')
      } 
    });
  } catch (error) {
    console.error("Learning Path Error:", error);
    res.status(500).json({ success: false, message: "Failed to generate learning path." });
  }
};

module.exports = { generateLearningPath };
