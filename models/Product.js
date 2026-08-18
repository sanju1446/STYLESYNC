import mongoose from "mongoose";

const ProductSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    category: {
      type: String,
      enum: ["tops", "bottoms", "shoes", "outerwear", "accessories"],
      required: true
    },
    color: { type: String, required: true },
    style: [String], // e.g. ["minimal", "smart_casual"]
    fit: [String], // e.g. ["relaxed", "slim"]
    price: { type: Number, required: true },
    currency: { type: String, default: "INR" },
    image: { type: String, required: true },
    productUrl: { type: String, default: "" }
  },
  { timestamps: true }
);

export default mongoose.models.Product || mongoose.model("Product", ProductSchema);
