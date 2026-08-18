import { NextResponse } from "next/server";
import { requireUser } from "@/lib/requireUser";
import WardrobeItem from "@/models/WardrobeItem";
import Product from "@/models/Product";
import { getPreferences } from "@/lib/preferences";
import { assembleOutfit } from "@/lib/recommendationEngine";
import { persistOutfit } from "@/lib/outfitHelpers";
import { getWeather } from "@/lib/weather";

export async function POST(req) {
  const { user, error } = await requireUser();
  if (error) return error;

  const { itemId } = await req.json();
  if (!itemId) {
    return NextResponse.json({ error: "itemId is required." }, { status: 400 });
  }

  const anchor = await WardrobeItem.findOne({ _id: itemId, user: user._id });
  if (!anchor) {
    return NextResponse.json({ error: "Wardrobe item not found." }, { status: 404 });
  }

  const wardrobeItems = await WardrobeItem.find({ user: user._id });
  const products = await Product.find();
  const prefs = await getPreferences(user._id);

  let weather = null;
  try {
    weather = await getWeather({ lat: user.location?.lat, lon: user.location?.lon, city: user.location?.city });
  } catch {}

  const items = assembleOutfit({
    wardrobeItems,
    products,
    prefs,
    anchorItem: anchor,
    allowBuy: true,
    weather
  });

  const outfit = await persistOutfit({
    userId: user._id,
    items,
    mode: "style_item",
    context: { anchorItem: anchor._id },
    prefs,
    weather,
    skinTone: user.personalDetails?.skinTone
  });

  return NextResponse.json(outfit);
}
