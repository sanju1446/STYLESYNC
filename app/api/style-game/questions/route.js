import { NextResponse } from "next/server";
import { requireUser } from "@/lib/requireUser";
import StyleGameResponse from "@/models/StyleGameResponse";
import { getQuestionsForLogin } from "@/lib/styleGameQuestions";

export async function GET() {
  const { user, error } = await requireUser();
  if (error) return error;

  if (user.styleGameComplete || user.loginCount > 10) {
    return NextResponse.json({ complete: true, questions: [] });
  }

  const loginNumber = user.loginCount;
  const answeredThisLogin = await StyleGameResponse.countDocuments({
    user: user._id,
    loginNumber
  });

  const allForLogin = getQuestionsForLogin(loginNumber);
  const remaining = allForLogin.slice(answeredThisLogin).map((q) => ({
    loginNumber: q.loginNumber,
    questionIndex: q.questionIndex,
    prompt: q.prompt,
    options: q.options.map((o) => ({ id: o.id, image: o.image }))
  }));

  return NextResponse.json({
    complete: remaining.length === 0,
    loginNumber,
    answeredThisLogin,
    questions: remaining
  });
}
