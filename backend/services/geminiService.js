// const { GoogleGenerativeAI } = require("@google/generative-ai");

// const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// async function classifyTicket(text) {
//   try {
//     const model = genAI.getGenerativeModel({
//       model: "gemini-1.5-flash",
//     });

//     const prompt = `
// You are a support ticket classifier.

// Classify the following issue into:
// - Category: Billing, Technical, Account, or General
// - Priority: High, Medium, or Low

// Issue:
// "${text}"

// Return ONLY valid JSON like this:
// {
//   "category": "Billing | Technical | Account | General",
//   "priority": "High | Medium | Low"
// }
//     `;

//     const result = await model.generateContent(prompt);
//     const response = result.response.text();

//     return JSON.parse(response);
//   } catch (error) {
//     console.log("⚠️ Gemini failed, using fallback");

//     // 🔁 FALLBACK LOGIC (VERY IMPORTANT)
//     const lower = text.toLowerCase();

//     if (lower.includes("payment") || lower.includes("refund")) {
//       return { category: "Billing", priority: "High" };
//     }
//     if (lower.includes("login") || lower.includes("password")) {
//       return { category: "Account", priority: "Medium" };
//     }
//     if (lower.includes("crash") || lower.includes("error")) {
//       return { category: "Technical", priority: "High" };
//     }

//     return { category: "General", priority: "Low" };
//   }
// }

// module.exports = classifyTicket;


// 1123ewrhhefhbuhgfxhucfxg//
// const { GoogleGenerativeAI } = require("@google/generative-ai");

// const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// async function classifyTicket(description) {
//   try {
//     const model = genAI.getGenerativeModel({
//   model: "models/gemini-1.0-pro",
// });


//     const prompt = `
// You are a support ticket classifier.

// Ticket description:
// "${description}"

// Classify the ticket and return ONLY valid JSON in this format:

// {
//   "category": "Billing | Technical | Account | General",
//   "priority": "High | Medium | Low",
//   "assignedQueue": "Billing Team | Tech Team | Account Team | General Support"
// }

// Do NOT add explanation. Return JSON only.
// `;

//     const result = await model.generateContent(prompt);

//     // ✅ Correct way to read Gemini response
//     const text = result.response.text();

//     console.log("🔹 Gemini raw response:", text);

//     // ✅ Parse JSON safely
//     const parsed = JSON.parse(text);

//     return parsed;
//   } catch (error) {
//     console.error("⚠️ Gemini failed, using fallback");
//     console.error(error.message);

//     // ✅ SAFE FALLBACK
//     return {
//       category: "General",
//       priority: "Low",
//       assignedQueue: "General Support",
//     };
//   }
// }

// module.exports = classifyTicket;

// const { GoogleGenerativeAI } = require("@google/generative-ai");

// // Initialize the API with your environment variable
// const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// async function classifyTicket(description) {
//   try {
//     // 1. Use gemini-1.5-flash for the best balance of speed and reliability
//     // 2. Setting responseMimeType to 'application/json' is the most robust way to get JSON
//     const model = genAI.getGenerativeModel({
//       model: "gemini-1.5-flash",
//       generationConfig: {
//         responseMimeType: "application/json",
//       },
//     });

//     const prompt = `
//       You are a support ticket classifier.
//       Analyze the ticket description and provide a classification.

//       Ticket description: "${description}"

//       Return a JSON object with this exact structure:
//       {
//         "category": "Billing | Technical | Account | General",
//         "priority": "High | Medium | Low",
//         "assignedQueue": "Billing Team | Tech Team | Account Team | General Support"
//       }
//     `;

//     // Request generation
//     const result = await model.generateContent(prompt);
//     const responseText = result.response.text();

//     console.log("🔹 Gemini raw response:", responseText);

//     // Parse the response
//     const parsed = JSON.parse(responseText);

//     // Final safety check: ensure the keys exist
//     return {
//       category: parsed.category || "General",
//       priority: parsed.priority || "Low",
//       assignedQueue: parsed.assignedQueue || "General Support",
//     };

//   } catch (error) {
//     // This catches API errors, Network errors, or JSON parsing errors
//     console.error("⚠️ Gemini failed!");
//     console.error("Error Detail:", error.message);

//     // ✅ SAFE FALLBACK
//     // If the API is down or the key is wrong, your app won't crash
//     return {
//       category: "General",
//       priority: "Low",
//       assignedQueue: "General Support",
//     };
//   }
// }

// module.exports = classifyTicket;



const { GoogleGenerativeAI } = require("@google/generative-ai");

// Use the environment variable - NEVER hardcode the key here
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

async function classifyTicket(description) {
  try {
    // Using 2.5 Flash for high speed and better JSON adherence
    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash", 
      generationConfig: {
        responseMimeType: "application/json",
      },
    });

    const prompt = `
      Task: Support Ticket Classification
      Description: "${description}"

      Return ONLY a JSON object with these keys:
      {
        "category": "Billing | Technical | Account | General",
        "priority": "High | Medium | Low",
        "assignedQueue": "Billing Team | Tech Team | Account Team | General Support"
      }
    `;

    const result = await model.generateContent(prompt);
    const text = result.response.text();

    console.log("🔹 Gemini response received.");

    // Parse the response
    const parsed = JSON.parse(text);

    return {
      category: parsed.category || "General",
      priority: parsed.priority || "Low",
      assignedQueue: parsed.assignedQueue || "General Support"
    };

  } catch (error) {
    console.error("⚠️ Gemini processing error:", error.message);

    // Robust Fallback Logic
    const lower = (description || "").toLowerCase();
    
    if (lower.includes("billing") || lower.includes("payment") || lower.includes("charge")) {
      return { category: "Billing", priority: "High", assignedQueue: "Billing Team" };
    }
    
    return {
      category: "General",
      priority: "Low",
      assignedQueue: "General Support",
    };
  }
}

module.exports = classifyTicket;