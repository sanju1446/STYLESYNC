import { NextResponse } from "next/server";
import { requireUser } from "@/lib/requireUser";
import Outfit from "@/models/Outfit";
import Interaction from "@/models/Interaction";
import WardrobeItem from "@/models/WardrobeItem";
import { nudgePreferences } from "@/lib/preferences";
import { inferTags } from "@/lib/recommendationEngine";

function tagsForOutfit(outfit) {
  const tags = { color: [], style: [], fit: [] };
  for (const item of outfit.items) {
    const inferred = inferTags(item.label || "");
    tags.style.push(...inferred.style);
    tags.fit.push(...inferred.fit);
  }
  return tags;
}

export async function POST(req) {
  const { user, error } = await requireUser();
  if (error) return error;

  const { outfitId, type, context } = await req.json();
  if (!outfitId || !["like", "dislike", "wore"].includes(type)) {
    return NextResponse.json({ error: "outfitId and a valid type are required." }, { status: 400 });
  }

  const outfit = await Outfit.findOne({ _id: outfitId, user: user._id });
  if (!outfit) {
    return NextResponse.json({ error: "Outfit not found." }, { status: 404 });
  }

  const interaction = await Interaction.findOneAndUpdate(
    { user: user._id, outfit: outfit._id, type },
    {
      user: user._id,
      outfit: outfit._id,
      type,
      dateWorn: type === "wore" ? new Date() : undefined,
      context: context || ""
    },
    { upsert: true, new: true, setDefaultsOnInsert: true }
  );

  // Improve future recommendations from likes/dislikes (spec §10).
  const tags = tagsForOutfit(outfit);
  if (type === "like") await nudgePreferences(user._id, tags, 2);
  if (type === "dislike") await nudgePreferences(user._id, tags, -2);

  if (type === "wore") {
    const wardrobeItemIds = outfit.items
      .filter((i) => i.source === "owned" && i.wardrobeItem)
      .map((i) => i.wardrobeItem);
    if (wardrobeItemIds.length) {
      await WardrobeItem.updateMany(
        { _id: { $in: wardrobeItemIds } },
        { $inc: { wearCount: 1 }, $set: { lastWornAt: new Date() } }
      );
    }
  }

  return NextResponse.json({ ok: true, interactionId: interaction._id });
}
