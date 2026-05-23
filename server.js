import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { GoogleGenerativeAI } from "@google/generative-ai";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

const genAI = new GoogleGenerativeAI(
  process.env.GEMINI_API_KEY
);

app.get("/", (req, res) => {
  res.send("Srijon StudyHub X AI Server Running 🚀");
});

app.post("/api/ai-tutor", async (req, res) => {

  try {

    const {
      message,
      language,
      code
    } = req.body;

    const model =
      genAI.getGenerativeModel({
        model: "gemini-1.5-flash"
      });

    const prompt = `
You are Srijon StudyHub X AI Coding Teacher.

Teach beginners very simply.

Programming Language:
${language}

Student Question:
${message}

Code:
${code || "No code provided"}

Give:
1. Simple explanation
2. Mistake if any
3. Fixed code example
4. Beginner friendly tip
`;

    const result =
      await model.generateContent(prompt);

    const response =
      await result.response;

    const text =
      response.text();

    res.json({
      success: true,
      reply: text
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      success: false,
      reply:
        "AI server error. Check Gemini API key."
    });

  }

});

const PORT =
  process.env.PORT || 3000;

app.listen(PORT, () => {

  console.log(
    `🚀 AI Server running on port ${PORT}`
  );

});