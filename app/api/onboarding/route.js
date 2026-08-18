import { NextResponse } from "next/server";
import { requireUser } from "@/lib/requireUser";

export async function POST(req) {
  const { user, error } = await requireUser();
  if (error) return error;

  const body = await req.json();

  user.personalDetails = {
    ...user.personalDetails,
    ...body
  };
  user.onboardingComplete = true;
  await user.save();

  return NextResponse.json({ ok: true, onboardingComplete: true });
}
