import { NextResponse } from "next/server";
import { requireUser } from "@/lib/requireUser";
import WardrobeItem from "@/models/WardrobeItem";
import Product from "@/models/Product";
import { getPreferences } from "@/lib/preferences";
import { assembleOutfit } from "@/lib/recommendationEngine";
import { persistOutfit } from "@/lib/outfitHelpers";
import { getWeather } from "@/lib/weather";

// Builds N outfits while avoiding exact-duplicate item combinations
// across calls, so hitting "Refresh" (spec §6) yields something new.
function shuffle(arr) {
  return [...arr].sort(() => Math.random() - 0.5);
}

export async function GET(req) {
  const { user, error } = await requireUser();
  if (error) return error;

  const wardrobeItems = await WardrobeItem.find({ user: user._id });
  const products = await Product.find();
  const prefs = await getPreferences(user._id);

  let weather = null;
  try {
    weather = await getWeather({ lat: user.location?.lat, lon: user.location?.lon, city: user.location?.city });
  } catch {
    weather = null;
  }

  const ownedOutfits = [];
  const buyOutfits = [];
  const usedAnchors = new Set();

  const tops = shuffle(wardrobeItems.filter((i) => i.category === "tops"));
  const anchors = tops.length ? tops : shuffle(wardrobeItems);

  // 2 outfits built purely from owned wardrobe items
  for (const anchor of anchors) {
    if (ownedOutfits.length >= 2) break;
    if (usedAnchors.has(String(anchor._id))) continue;
    const items = assembleOutfit({
      wardrobeItems,
      products,
      prefs,
      anchorItem: anchor,
      allowBuy: false,
      weather
    });
    if (items.length >= 3) {
      usedAnchors.add(String(anchor._id));
      const saved = await persistOutfit({ userId: user._id, items, mode: "feed_owned", prefs, weather, skinTone: user.personalDetails?.skinTone });
      if (saved) ownedOutfits.push(saved);
    }
  }

  // 2 outfits that combine owned pieces with a suggested buy
  for (const anchor of anchors) {
    if (buyOutfits.length >= 2) break;
    const items = assembleOutfit({
      wardrobeItems,
      products,
      prefs,
      anchorItem: anchor,
      allowBuy: true,
      weather
    });
    const hasBuy = items.some((i) => i.source === "buy");
    if (items.length >= 3 && hasBuy) {
      const saved = await persistOutfit({ userId: user._id, items, mode: "feed_buy", prefs, weather, skinTone: user.personalDetails?.skinTone });
      if (saved) buyOutfits.push(saved);
    }
  }

  return NextResponse.json({
    weather,
    ownedOutfits,
    buyOutfits,
    wardrobeCount: wardrobeItems.length
  });
}
