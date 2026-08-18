import mongoose from "mongoose";

const WardrobeItemSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    image: { type: String, required: true }, // data URL or hosted URL

    // Auto-detected by lib/visionAnalyze.js — user should not have to
    // type these in manually (spec §4).
    category: {
      type: String,
      enum: ["tops", "bottoms", "shoes", "outerwear", "accessories"],
      required: true
    },
    subtype: { type: String, default: "" }, // e.g. "Oversized Shirt"
    color: { type: String, required: true }, // e.g. "Black"
    label: { type: String, required: true }, // e.g. "Black Oversized Shirt"

    // How many times this exact item has appeared in a "Wore" outfit —
    // used to avoid repeating the same combination too often.
    wearCount: { type: Number, default: 0 },
    lastWornAt: Date
  },
  { timestamps: true }
);

WardrobeItemSchema.index({ user: 1, category: 1 });

export default mongoose.models.WardrobeItem ||
  mongoose.model("WardrobeItem", WardrobeItemSchema);
