import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import User from "@/models/User";
import StyleGameResponse from "@/models/StyleGameResponse";
import { getQuestionsForLogin } from "@/lib/styleGameQuestions";
import NavBar from "@/components/NavBar";

export default async function AppLayout({ children }) {
  const session = getSession();
  if (!session?.userId) redirect("/login");

  await connectDB();
  const user = await User.findById(session.userId);
  if (!user) redirect("/login");
  if (!user.onboardingComplete) redirect("/onboarding");

  if (!user.styleGameComplete && user.loginCount <= 10) {
    const dueToday = getQuestionsForLogin(user.loginCount).length;
    const answeredToday = await StyleGameResponse.countDocuments({
      user: user._id,
      loginNumber: user.loginCount
    });
    if (answeredToday < dueToday) redirect("/style-game");
  }

  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <NavBar />
      <main className="flex-1 pb-20 md:pb-0">{children}</main>
    </div>
  );
}
