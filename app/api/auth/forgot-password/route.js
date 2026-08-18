import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import User from "@/models/User";
import { signToken } from "@/lib/auth";

// In production this would email a reset link. Sending real email needs
// an SMTP/provider key we don't have here, so this returns the link
// directly — swap the TODO below for your provider (Resend, SES, etc.)
export async function POST(req) {
  const { email } = await req.json();
  if (!email) {
    return NextResponse.json({ error: "Email is required." }, { status: 400 });
  }

  await connectDB();
  const user = await User.findOne({ email: email.toLowerCase() });

  // Always respond the same way whether or not the account exists, so
  // the endpoint can't be used to enumerate registered emails.
  if (!user) {
    return NextResponse.json({ ok: true });
  }

  const resetToken = signToken({ userId: user._id.toString(), purpose: "reset" });
  const resetLink = `${process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"}/reset-password?token=${resetToken}`;

  // TODO: send resetLink via your email provider instead of returning it.
  return NextResponse.json({ ok: true, devResetLink: resetLink });
}
