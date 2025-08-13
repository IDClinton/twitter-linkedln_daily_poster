// const { GoogleGenerativeAI } = require("@google/generative-ai");
// require("dotenv").config();

// const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// // Fallback messages
// const fallbackPosts = [
//   "Discipline is the bridge between goals and accomplishment.",
//   "Consistency builds trust. Trust builds sales.",
//   "Work in silence. Let your success make the noise.",
//   "Start small, think big, scale fast.",
//   "Execution is more important than ideas.",
// ];

// async function generatePost() {
//   try {
//     const model = genAI.getGenerativeModel({ model: "gemini-pro" });

//     const prompt = `Write a unique and motivational social media post (under 280 characters) on entrepreneurship. Avoid repeating previous content.`;

//     const result = await model.generateContent(prompt);
//     const response = result.response;
//     const text = response.text().trim();

//     if (!text || text.length === 0) {
//       throw new Error("Gemini returned empty content");
//     }

//     console.log("✅ Gemini-generated post:", text);
//     return text;
//   } catch (error) {
//     console.error("Gemini error:", error.message);
//     const fallback = fallbackPosts[Math.floor(Math.random() * fallbackPosts.length)];
//     console.log("⚠️ Using fallback post:", fallback);
//     return fallback;
//   }
// }

// module.exports = { generatePost };


const axios = require("axios");
require("dotenv").config();

// Fallback posts
const fallbackPosts = [
  "Discipline is the bridge between goals and accomplishment.",
  "Consistency builds trust. Trust builds sales.",
  "Work in silence. Let your success make the noise.",
  "Start small, think big, scale fast.",
  "Execution is more important than ideas.",
];

async function generatePost() {
  try {
    const response = await axios.post(
      "https://api-inference.huggingface.co/models/mistralai/Mistral-7B-Instruct-v0.1",
      { inputs: "Write a unique and motivational tweet about entrepreneurship (under 280 characters)." },
      {
        headers: {
          Authorization: `Bearer ${process.env.HUGGINGFACE_TOKEN}`,
        },
      }
    );

    const text = response.data[0]?.generated_text?.trim();
    if (!text) throw new Error("HuggingFace returned no content");

    console.log("✅ HuggingFace-generated post:", text);
    return text;
  } catch (error) {
    console.error("HuggingFace error:", error.message);
    const fallback = fallbackPosts[Math.floor(Math.random() * fallbackPosts.length)];
    console.log("⚠️ Using fallback post:", fallback);
    return fallback;
  }
}

module.exports = { generatePost };
