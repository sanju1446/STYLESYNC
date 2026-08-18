import { NextResponse } from "next/server";
import { requireUser } from "@/lib/requireUser";
import WardrobeItem from "@/models/WardrobeItem";

export async function GET(req) {
  const { user, error } = await requireUser();
  if (error) return error;

  const { searchParams } = new URL(req.url);
  const category = searchParams.get("category");

  const query = { user: user._id };
  if (category && category !== "all") query.category = category;

  const items = await WardrobeItem.find(query).sort({ createdAt: -1 });
  return NextResponse.json(items);
}

export async function POST(req) {
  const { user, error } = await requireUser();
  if (error) return error;

  const { image, category, subtype, color, label } = await req.json();
  if (!image || !category || !color || !label) {
    return NextResponse.json({ error: "Missing required item fields." }, { status: 400 });
  }

  const item = await WardrobeItem.create({
    user: user._id,
    image,
    category,
    subtype: subtype || "",
    color,
    label
  });

  return NextResponse.json(item, { status: 201 });
}
