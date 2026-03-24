const OpenAI = require("openai");

const openai = new OpenAI({
  apiKey: process.env.API_KEY,
});

const generateSuggestions = async (resumeText, jd) => {
  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "user",
          content: `Analyze this resume and give improvements:\n${resumeText}`,
        },
      ],
    });

    return [response.choices[0].message.content];
  } catch (err) {
    console.error("OpenAI Error:", err.message);
    return ["AI suggestions unavailable"];
  }
};

module.exports = generateSuggestions;