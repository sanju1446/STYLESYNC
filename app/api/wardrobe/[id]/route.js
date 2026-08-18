import { NextResponse } from "next/server";
import { requireUser } from "@/lib/requireUser";
import WardrobeItem from "@/models/WardrobeItem";

export async function DELETE(_req, { params }) {
  const { user, error } = await requireUser();
  if (error) return error;

  const item = await WardrobeItem.findOneAndDelete({ _id: params.id, user: user._id });
  if (!item) {
    return NextResponse.json({ error: "Item not found." }, { status: 404 });
  }

  return NextResponse.json({ ok: true });
}
