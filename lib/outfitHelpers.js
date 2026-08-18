import Outfit from "@/models/Outfit";
import { buildExplanation } from "@/lib/recommendationEngine";

export async function persistOutfit({ userId, items, mode, context = {}, prefs, weather, occasion, moodText, skinTone, score = 0 }) {
  if (!items.length) return null;

  const explanation = buildExplanation({ items, prefs, occasion, moodText, weather, skinTone });

  const outfit = await Outfit.create({
    user: userId,
    items,
    mode,
    context,
    explanation,
    score
  });

  return {
    _id: outfit._id,
    items: outfit.items,
    explanation: outfit.explanation,
    mode: outfit.mode
  };
}
