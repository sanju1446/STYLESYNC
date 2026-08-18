import { NextResponse } from "next/server";
import { requireUser } from "@/lib/requireUser";
import Interaction from "@/models/Interaction";
import OutfitRating from "@/models/OutfitRating";

export async function GET(req) {
  const { user, error } = await requireUser();
  if (error) return error;

  const { searchParams } = new URL(req.url);
  const tab = searchParams.get("tab") || "collection"; // collection | likes

  const interactions = await Interaction.find({
    user: user._id,
    type: tab === "likes" ? "like" : "wore"
  })
    .populate("outfit")
    .sort({ createdAt: -1 });

  const ratings = await OutfitRating.find({ user: user._id });
  const ratingByInteraction = new Map(ratings.map((r) => [String(r.interaction), r]));

  const results = interactions
    .filter((i) => i.outfit)
    .map((i) => ({
      interactionId: i._id,
      dateWorn: i.dateWorn,
      context: i.context,
      outfit: i.outfit,
      rating: ratingByInteraction.get(String(i._id))?.stars || null
    }));

  return NextResponse.json(results);
}
