import mongoose from "mongoose";

// A single running document per user. Every style-game answer and every
// like/dislike nudges the weighted maps below rather than storing raw
// "user picked outfit B" rows (spec §5 explicitly asks for extracted
// preference signal, not raw choices).
const StylePreferenceSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, unique: true },

    // Each map holds a tag -> score (-5..5). Positive = liked, negative = avoided.
    colorScores: { type: Map, of: Number, default: {} },
    fitScores: { type: Map, of: Number, default: {} }, // e.g. relaxed, slim, oversized
    styleScores: { type: Map, of: Number, default: {} }, // e.g. minimal, streetwear, formal, smart_casual
    categoryScores: { type: Map, of: Number, default: {} }, // e.g. sneakers, heels, blazers

    // Short human-readable summary regenerated after each update, shown
    // on the profile page and used to seed "why this outfit" copy.
    summary: {
      prefers: [String],
      avoids: [String]
    }
  },
  { timestamps: true }
);

export default mongoose.models.StylePreference ||
  mongoose.model("StylePreference", StylePreferenceSchema);
