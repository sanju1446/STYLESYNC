import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import User from "@/models/User";

export default async function RootPage() {
  const session = getSession();
  if (!session?.userId) redirect("/login");

  await connectDB();
  const user = await User.findById(session.userId);
  if (!user) redirect("/login");
  if (!user.onboardingComplete) redirect("/onboarding");

  redirect("/home");
}
