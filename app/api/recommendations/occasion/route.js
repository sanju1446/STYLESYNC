import { NextResponse } from "next/server";
import { requireUser } from "@/lib/requireUser";
import WardrobeItem from "@/models/WardrobeItem";
import Product from "@/models/Product";
import { getPreferences } from "@/lib/preferences";
import { assembleOutfit, OCCASION_STYLE_MAP } from "@/lib/recommendationEngine";
import { persistOutfit } from "@/lib/outfitHelpers";
import { getWeather } from "@/lib/weather";

export async function POST(req) {
  const { user, error } = await requireUser();
  if (error) return error;

  const { occasion } = await req.json();
  if (!occasion || !OCCASION_STYLE_MAP[occasion]) {
    return NextResponse.json({ error: "Unknown occasion." }, { status: 400 });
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
    desiredStyles: OCCASION_STYLE_MAP[occasion],
    allowBuy: true,
    weather
  });

  const outfit = await persistOutfit({
    userId: user._id,
    items,
    mode: "occasion",
    context: { occasion },
    prefs,
    weather,
    occasion,
    skinTone: user.personalDetails?.skinTone
  });

  return NextResponse.json(outfit);
}
