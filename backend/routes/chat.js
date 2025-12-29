import express from "express";
import axios from "axios";
import dotenv from "dotenv";
dotenv.config();

const router = express.Router();
const GROQ_KEY = process.env.GROQ_KEY;

router.post("/ask", async (req, res) => {
  const { message } = req.body;
  if (!message) return res.status(400).json({ error: "message required" });

  try {
    const payload = {
      model: "llama-3.1-8b-instant",   // UPDATED MODEL
      messages: [
        { role: "system", content: "You are NEO, a Gen-Z phone expert. Be short, sharp & helpful." },
        { role: "user", content: message }
      ],
    };

    const response = await axios.post(
      "https://api.groq.com/openai/v1/chat/completions",
      payload,
      {
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${GROQ_KEY}`,
        },
      }
    );

    const reply = response?.data?.choices?.[0]?.message?.content;
    res.json({ reply });

  } catch (err) {
    console.error("CHAT ERROR:", err.response?.data || err.message);
    res.status(500).json({
      error: "chat_failed",
      detail: err.response?.data || err.message
    });
  }
});

export default router;
