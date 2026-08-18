import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import User from "@/models/User";
import { verifyPassword, signToken, setAuthCookie } from "@/lib/auth";

export async function POST(req) {
  const { email, password } = await req.json();

  if (!email || !password) {
    return NextResponse.json({ error: "Email and password are required." }, { status: 400 });
  }

  await connectDB();

  const user = await User.findOne({ email: email.toLowerCase() });
  if (!user || !(await verifyPassword(password, user.passwordHash))) {
    return NextResponse.json({ error: "Invalid email or password." }, { status: 401 });
  }

  // Drives spec §5: the mandatory style game runs on each of the first
  // 10 logins, then disappears.
  user.loginCount += 1;
  await user.save();

  const token = signToken({ userId: user._id.toString() });
  setAuthCookie(token);

  return NextResponse.json({
    id: user._id,
    name: user.name,
    onboardingComplete: user.onboardingComplete,
    loginCount: user.loginCount,
    styleGameComplete: user.styleGameComplete
  });
}
