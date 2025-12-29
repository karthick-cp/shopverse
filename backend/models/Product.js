import mongoose from "mongoose";

const ProductSchema = new mongoose.Schema({
  name: String,
  brand: String,
  price: Number,
  image: String
});

export default mongoose.model("Product", ProductSchema);
