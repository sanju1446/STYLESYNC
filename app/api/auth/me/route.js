import { NextResponse } from "next/server";
import { requireUser } from "@/lib/requireUser";

export async function GET() {
  const { user, error } = await requireUser();
  if (error) return error;

  return NextResponse.json({
    id: user._id,
    name: user.name,
    email: user.email,
    theme: user.theme,
    onboardingComplete: user.onboardingComplete,
    loginCount: user.loginCount,
    styleGameComplete: user.styleGameComplete,
    personalDetails: user.personalDetails
  });
}
