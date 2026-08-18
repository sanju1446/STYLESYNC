import mongoose from "mongoose";

const PersonalDetailsSchema = new mongoose.Schema(
  {
    profilePicture: { type: String, default: "" }, // data URL or hosted URL
    age: Number,
    gender: {
      type: String,
      enum: ["woman", "man", "nonbinary", "prefer_not_to_say"]
    },
    heightCm: Number,
    weightKg: Number,
    bodyType: {
      type: String,
      enum: [
        "slim",
        "athletic",
        "average",
        "curvy",
        "plus_size",
        "broad",
        "petite"
      ]
    },
    skinTone: {
      type: String,
      // Visual selector on the client maps a swatch to one of these keys
      enum: [
        "porcelain",
        "fair",
        "light_medium",
        "medium",
        "tan",
        "deep",
        "ebony"
      ]
    },
    clothingSizeTop: String, // e.g. "M", "L"
    clothingSizeBottom: String, // e.g. "32", "M"
    shoeSize: String,
    notes: String // free-text for "other sizing information"
  },
  { _id: false }
);

const UserSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true },

    onboardingComplete: { type: Boolean, default: false },
    personalDetails: { type: PersonalDetailsSchema, default: () => ({}) },

    // First-10-login style game (spec §5)
    loginCount: { type: Number, default: 0 },
    styleGameComplete: { type: Boolean, default: false },

    theme: { type: String, enum: ["dark", "light"], default: "dark" },

    // Cached last-known location for the weather widget
    location: {
      city: String,
      lat: Number,
      lon: Number
    }
  },
  { timestamps: true }
);

export default mongoose.models.User || mongoose.model("User", UserSchema);
