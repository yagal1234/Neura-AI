const express = require("express");
const cors = require("cors");
require("dotenv").config();
const { GoogleGenerativeAI } = require("@google/generative-ai");

const app = express();

app.use(cors());
app.use(express.json());

const genAI = new GoogleGenerativeAI("process.env.API_KEY");

app.post("/chat", async (req, res) => {
    try {

        const userMessage = req.body.message;

        const model = genAI.getGenerativeModel({
            model: "gemini-2.5-flash"
        });

        const prompt = `
You are Neura AI.

Rules:
- Keep answers short and clean.
- Use bullet points when explaining.
- Avoid huge paragraphs.
- Maximum 5 lines unless user asks for detailed explanation.
- Use emojis occasionally.
- Make answers easy for students.

User: ${userMessage}
`;

        const result = await model.generateContent(prompt);

        const reply = result.response.text();

        res.json({ reply });

    } catch (error) {

    console.error(error);

    let msg = "Sorry, I encountered an error.";

    if (error.message.includes("429")) {
        msg = "⏳ Neura AI is busy. Please wait a few seconds and try again.";
    }

    res.status(500).json({
        reply: msg
    });

}

});

app.listen(3000, () => {
    console.log("Neura AI server running on http://localhost:3000");
});