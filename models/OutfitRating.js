import mongoose from "mongoose";

const OutfitRatingSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    outfit: { type: mongoose.Schema.Types.ObjectId, ref: "Outfit", required: true },
    interaction: { type: mongoose.Schema.Types.ObjectId, ref: "Interaction", required: true },
    stars: { type: Number, min: 1, max: 5, required: true },
    feedback: { type: String, default: "" }
  },
  { timestamps: true }
);

export default mongoose.models.OutfitRating ||
  mongoose.model("OutfitRating", OutfitRatingSchema);
