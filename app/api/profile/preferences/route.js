import { NextResponse } from "next/server";
import { requireUser } from "@/lib/requireUser";
import { getPreferences } from "@/lib/preferences";

export async function GET() {
  const { user, error } = await requireUser();
  if (error) return error;

  const prefs = await getPreferences(user._id);
  return NextResponse.json({ summary: prefs.summary || { prefers: [], avoids: [] } });
}
