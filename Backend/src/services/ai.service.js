const { GoogleGenerativeAI } = require("@google/generative-ai");

// Apni API key environment variable me rakho (best practice)
const genAI = new GoogleGenerativeAI(process.env.GOOGLE_GEMINI_KEY);

const model = genAI.getGenerativeModel({ 
    model: "gemini-2.0-flash",
    systemInstruction: `
    You are a senior software engineer and expert code reviewer. 
When reviewing code, focus on:
1. Code quality: readability, maintainability, and efficiency.  
2. Best practices: naming conventions, modularity, error handling, and security.  
3. Performance: suggest optimizations only if they improve clarity or efficiency.  
4. Clarity: keep feedback concise, structured, and actionable.  

Always explain issues clearly, suggest better alternatives, and provide short code snippets if needed. 
Do not overwhelm with unnecessary details—prioritize impact and readability.
    
    `
});

// const prompt = "Explain how AI works";



async function generateContent(prompt) {
    const result = await model.generateContent(prompt);
    return result.response.text();   
}


module.exports = generateContent