import { NextResponse } from "next/server";
import { requireUser } from "@/lib/requireUser";

export async function PATCH(req) {
  const { user, error } = await requireUser();
  if (error) return error;

  const { theme } = await req.json();
  if (!["dark", "light"].includes(theme)) {
    return NextResponse.json({ error: "Invalid theme" }, { status: 400 });
  }

  user.theme = theme;
  await user.save();
  return NextResponse.json({ ok: true });
}
