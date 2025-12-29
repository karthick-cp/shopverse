import express from "express";
import Product from "../models/Product.js";
import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

const router = express.Router();
const SERPAPI_KEY = process.env.SERPAPI_KEY;

// ---------------------------------------
// GET PRODUCTS (with dynamic image fetch)
// ---------------------------------------
router.get("/", async (req, res) => {
  try {
    let products = await Product.find();

    // If product has NULL image, fetch from SerpAPI dynamically
    for (let p of products) {
      if (!p.image) {
        const serp = await axios.get("https://serpapi.com/search.json", {
          params: {
            q: `${p.name} phone transparent png`,
            tbm: "isch",
            api_key: SERPAPI_KEY,
            num: 5
          }
        });

        const imgs = serp.data.images_results?.map(i =>
          i.original || i.thumbnail || i.link
        );

        if (imgs?.length > 0) {
          p.image = imgs[0];
          await p.save();
        }
      }
    }

    res.json(products);

  } catch (err) {
    console.log("Dynamic fetch error:", err.message);
    res.status(500).json({ error: "failed" });
  }
});

// ---------------------------------------
// SEED ROUTE (no images needed)
// ---------------------------------------
router.get("/seed", async (req, res) => {
  const sample = [
    { name: "iQOO Neo 9", brand: "iQOO", price: 28999 },
    { name: "Google Pixel 8", brand: "Google", price: 64999 },
    { name: "Nothing Phone 2", brand: "Nothing", price: 39999 },
    { name: "Samsung S23 Ultra", brand: "Samsung", price: 99999 }
  ];

  await Product.deleteMany({});
  await Product.insertMany(sample);

  res.send("Seeded");
});

export default router;
