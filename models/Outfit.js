import mongoose from "mongoose";

const OutfitItemSchema = new mongoose.Schema(
  {
    source: { type: String, enum: ["owned", "buy"], required: true },
    wardrobeItem: { type: mongoose.Schema.Types.ObjectId, ref: "WardrobeItem" },
    product: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
    // denormalized snapshot so outfit cards render without extra joins
    label: String,
    image: String,
    category: String
  },
  { _id: false }
);

const OutfitSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    items: { type: [OutfitItemSchema], default: [] },

    // How this outfit came to be generated
    mode: {
      type: String,
      enum: ["feed_owned", "feed_buy", "style_item", "occasion", "mood_weather"],
      required: true
    },
    context: {
      occasion: String,
      moodText: String,
      weatherSummary: String,
      anchorItem: { type: mongoose.Schema.Types.ObjectId, ref: "WardrobeItem" }
    },

    explanation: { type: String, default: "" }, // "Why this outfit"
    score: { type: Number, default: 0 } // internal ranking score from the engine
  },
  { timestamps: true }
);

export default mongoose.models.Outfit || mongoose.model("Outfit", OutfitSchema);
