import express from "express";
import axios from "axios";
import dotenv from "dotenv";
dotenv.config();

const router = express.Router();
const SERPAPI_KEY = process.env.SERPAPI_KEY;

// GET /api/image-search?q=...
router.get("/", async (req, res) => {
  const q = req.query.q;
  if (!q) return res.status(400).json({ images: [], error: "missing q" });
  if (!SERPAPI_KEY) return res.status(500).json({ images: [], error: "SERPAPI_KEY not set" });

  try {
    const url = `https://serpapi.com/search.json`;
    const params = {
      q,
      tbm: "isch",
      ijn: 0,
      api_key: SERPAPI_KEY,
      num: 10
    };

    const response = await axios.get(url, { params, timeout: 15000 });
    const data = response.data || {};
    const imgs = (data.images_results || []).map(it => it.original || it.thumbnail || it.link || it.source).filter(Boolean);
    res.json({ images: imgs.slice(0, 8) });
  } catch (err) {
    console.error("image-search error:", err.message || err);
    res.status(500).json({ images: [], error: err.message || "failed" });
  }
});

export default router;
