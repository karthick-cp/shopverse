import express from "express";
import axios from "axios";

const router = express.Router();

router.get("/proxy", async (req, res) => {
  try {
    const url = req.query.url;
    if (!url) return res.status(400).send("Missing url");

    const img = await axios.get(url, { responseType: "arraybuffer" });

    res.set("Content-Type", "image/png");
    res.send(img.data);

  } catch (err) {
    res.status(500).send("Failed to fetch");
  }
});

export default router;
