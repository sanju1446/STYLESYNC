import mongoose from "mongoose";

const InteractionSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    outfit: { type: mongoose.Schema.Types.ObjectId, ref: "Outfit", required: true, index: true },
    type: { type: String, enum: ["like", "dislike", "wore"], required: true },

    // Only set when type === "wore"
    dateWorn: Date,
    context: String
  },
  { timestamps: true }
);

InteractionSchema.index({ user: 1, outfit: 1, type: 1 }, { unique: true });

export default mongoose.models.Interaction ||
  mongoose.model("Interaction", InteractionSchema);
