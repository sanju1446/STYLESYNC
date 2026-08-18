import { NextResponse } from "next/server";
import { requireUser } from "@/lib/requireUser";
import WardrobeItem from "@/models/WardrobeItem";
import Product from "@/models/Product";
import { getPreferences } from "@/lib/preferences";
import { assembleOutfit, moodTextToStyleTags } from "@/lib/recommendationEngine";
import { persistOutfit } from "@/lib/outfitHelpers";
import { getWeather } from "@/lib/weather";

export async function POST(req) {
  const { user, error } = await requireUser();
  if (error) return error;

  const { moodText, lat, lon } = await req.json();
  if (!moodText || !moodText.trim()) {
    return NextResponse.json({ error: "Tell us how you're feeling first." }, { status: 400 });
  }

  const wardrobeItems = await WardrobeItem.find({ user: user._id });
  const products = await Product.find();
  const prefs = await getPreferences(user._id);

  let weather;
  try {
    weather = await getWeather({
      lat: lat ?? user.location?.lat,
      lon: lon ?? user.location?.lon,
      city: user.location?.city
    });
  } catch {
    weather = null;
  }

  const { preferred, avoided } = moodTextToStyleTags(moodText);

  const items = assembleOutfit({
    wardrobeItems,
    products,
    prefs,
    desiredStyles: preferred,
    allowBuy: true,
    weather
  }).filter((item) => {
    // Soft-filter out anything whose label suggests an avoided style
    // (e.g. "I don't want anything flashy" -> avoid loud/streetwear cues).
    if (!avoided.length) return true;
    const label = (item.label || "").toLowerCase();
    return !avoided.some((tag) => label.includes(tag));
  });

  const outfit = await persistOutfit({
    userId: user._id,
    items,
    mode: "mood_weather",
    context: { moodText, weatherSummary: weather ? `${weather.tempC}°C ${weather.condition}` : "" },
    prefs,
    weather,
    moodText,
    skinTone: user.personalDetails?.skinTone
  });

  return NextResponse.json({ ...outfit, weather });
}
