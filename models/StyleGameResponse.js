import mongoose from "mongoose";

const StyleGameResponseSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    loginNumber: { type: Number, required: true }, // 1..10
    questionIndex: { type: Number, required: true }, // 0 or 1 within that login

    prompt: { type: String, required: true },
    chosenOptionTags: {
      // the style/color/fit tags carried by the option the user picked
      style: [String],
      color: [String],
      fit: [String]
    },
    rejectedOptionTags: {
      style: [String],
      color: [String],
      fit: [String]
    }
  },
  { timestamps: true }
);

export default mongoose.models.StyleGameResponse ||
  mongoose.model("StyleGameResponse", StyleGameResponseSchema);
