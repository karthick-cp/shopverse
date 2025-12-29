import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

import productRoutes from "./routes/products.js";
import chatRoutes from "./routes/chat.js";
import imageProxy from "./routes/imageProxy.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log("DB error:", err));

// Routes
app.use("/api/products", productRoutes);
app.use("/api/chat", chatRoutes);
app.use("/api/images", imageProxy);

// Start
app.listen(process.env.PORT, () => {
  console.log("Server running on", process.env.PORT);
});
