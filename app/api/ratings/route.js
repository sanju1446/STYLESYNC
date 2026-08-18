import { NextResponse } from "next/server";
import { requireUser } from "@/lib/requireUser";
import OutfitRating from "@/models/OutfitRating";
import Interaction from "@/models/Interaction";
import Outfit from "@/models/Outfit";
import { nudgePreferences } from "@/lib/preferences";
import { inferTags } from "@/lib/recommendationEngine";

export async function POST(req) {
  const { user, error } = await requireUser();
  if (error) return error;

  const { interactionId, stars, feedback } = await req.json();
  if (!interactionId || !stars || stars < 1 || stars > 5) {
    return NextResponse.json({ error: "interactionId and a 1-5 star rating are required." }, { status: 400 });
  }

  const interaction = await Interaction.findOne({ _id: interactionId, user: user._id, type: "wore" });
  if (!interaction) {
    return NextResponse.json({ error: "Worn outfit not found." }, { status: 404 });
  }

  const rating = await OutfitRating.findOneAndUpdate(
    { interaction: interaction._id },
    { user: user._id, outfit: interaction.outfit, interaction: interaction._id, stars, feedback: feedback || "" },
    { upsert: true, new: true, setDefaultsOnInsert: true }
  );

  // High ratings reinforce the outfit's tags further; low ratings soften them.
  const outfit = await Outfit.findById(interaction.outfit);
  if (outfit) {
    const delta = stars >= 4 ? 1.5 : stars <= 2 ? -1.5 : 0;
    if (delta !== 0) {
      const tags = { color: [], style: [], fit: [] };
      for (const item of outfit.items) {
        const inferred = inferTags(item.label || "");
        tags.style.push(...inferred.style);
        tags.fit.push(...inferred.fit);
      }
      await nudgePreferences(user._id, tags, delta);
    }
  }

  return NextResponse.json({ ok: true, rating: rating.stars });
}
