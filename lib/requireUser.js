import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import User from "@/models/User";

// Call at the top of any protected route handler. Returns either
// { user } or { error: NextResponse } — check `.error` and return it
// directly if present.
export async function requireUser() {
  const session = getSession();
  if (!session?.userId) {
    return { error: NextResponse.json({ error: "Not authenticated" }, { status: 401 }) };
  }
  await connectDB();
  const user = await User.findById(session.userId);
  if (!user) {
    return { error: NextResponse.json({ error: "User not found" }, { status: 401 }) };
  }
  return { user };
}
