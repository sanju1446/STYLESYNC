import { NextResponse } from "next/server";
import { requireUser } from "@/lib/requireUser";
import StyleGameResponse from "@/models/StyleGameResponse";
import User from "@/models/User";
import { styleGameQuestions } from "@/lib/styleGameQuestions";
import { nudgePreferences } from "@/lib/preferences";

export async function POST(req) {
  const { user, error } = await requireUser();
  if (error) return error;

  const { loginNumber, questionIndex, chosenOptionId } = await req.json();

  const question = styleGameQuestions.find(
    (q) => q.loginNumber === loginNumber && q.questionIndex === questionIndex
  );
  if (!question) {
    return NextResponse.json({ error: "Unknown question." }, { status: 400 });
  }

  const chosen = question.options.find((o) => o.id === chosenOptionId);
  const rejected = question.options.find((o) => o.id !== chosenOptionId);
  if (!chosen) {
    return NextResponse.json({ error: "Unknown option." }, { status: 400 });
  }

  await StyleGameResponse.create({
    user: user._id,
    loginNumber,
    questionIndex,
    prompt: question.prompt,
    chosenOptionTags: chosen.tags,
    rejectedOptionTags: rejected?.tags || {}
  });

  // Extract signal from the choice rather than storing "picked B" —
  // reinforce the chosen tags, softly discourage the rejected ones.
  await nudgePreferences(user._id, chosen.tags, 1.5);
  if (rejected?.tags) await nudgePreferences(user._id, rejected.tags, -0.75);

  const totalAnswered = await StyleGameResponse.countDocuments({ user: user._id });
  const isDone = totalAnswered >= 20 || user.loginCount >= 10;

  if (isDone && !user.styleGameComplete) {
    await User.findByIdAndUpdate(user._id, { styleGameComplete: true });
  }

  return NextResponse.json({ ok: true, totalAnswered, styleGameComplete: isDone });
}
