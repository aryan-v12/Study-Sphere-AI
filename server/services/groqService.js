const { Groq } = require("groq-sdk");

// Initialize Groq client
const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

// Utility to sleep (for exponential backoff)
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Base wrapper to call Groq with exponential backoff for rate limits.
 */
const callGroq = async (prompt, systemInstruction = "You are a helpful AI study assistant.", model = "llama-3.3-70b-versatile", responseFormat = null) => {
  let retries = 3;
  let delay = 1000;

  while (retries > 0) {
    try {
      const messages = [
        { role: "system", content: systemInstruction },
        { role: "user", content: prompt }
      ];

      const completionArgs = {
        messages,
        model,
        temperature: 0.3,
        max_tokens: 3000,
      };

      if (responseFormat) {
        completionArgs.response_format = { type: responseFormat };
      }

      const response = await groq.chat.completions.create(completionArgs);
      return response.choices[0]?.message?.content || "";

    } catch (error) {
      if (error.status === 429) {
        console.warn(`Groq Rate limit hit. Retrying in ${delay}ms...`);
        await sleep(delay);
        retries--;
        delay *= 2; // Exponential backoff
      } else {
        console.error("Groq API Error:", error);
        throw new Error("Failed to generate AI response.");
      }
    }
  }
  throw new Error("Groq API Rate limit exceeded after retries.");
};

/**
 * Chunk large texts to fit inside Groq's context window.
 * Returns an array of strings.
 */
const chunkText = (text, maxLength = 20000) => {
  const chunks = [];
  let currentPos = 0;

  while (currentPos < text.length) {
    let endPos = currentPos + maxLength;
    if (endPos < text.length) {
      // Try to slice at a newline
      let nextNewline = text.lastIndexOf("\n", endPos);
      if (nextNewline > currentPos) {
        endPos = nextNewline;
      }
    }
    chunks.push(text.slice(currentPos, endPos));
    currentPos = endPos;
  }
  
  return chunks;
};

module.exports = { callGroq, chunkText };
