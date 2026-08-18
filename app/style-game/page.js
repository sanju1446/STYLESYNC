"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import StyleGameCard from "@/components/StyleGameCard";
import SkeletonLoader from "@/components/SkeletonLoader";

export default function StyleGamePage() {
  const router = useRouter();
  const [questions, setQuestions] = useState(null);
  const [index, setIndex] = useState(0);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetch("/api/style-game/questions")
      .then((r) => r.json())
      .then((data) => {
        if (data.complete) {
          router.push("/home");
          return;
        }
        setQuestions(data.questions);
      });
  }, [router]);

  async function handleChoose(option) {
    const q = questions[index];
    setSaving(true);
    try {
      await fetch("/api/style-game", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          loginNumber: q.loginNumber,
          questionIndex: q.questionIndex,
          chosenOptionId: option.id
        })
      });
      if (index + 1 < questions.length) {
        setIndex((i) => i + 1);
      } else {
        router.push("/home");
        router.refresh();
      }
    } finally {
      setSaving(false);
    }
  }

  if (!questions) {
    return (
      <div className="grid min-h-screen place-items-center bg-ivory-50 dark:bg-charcoal-950 px-4">
        <SkeletonLoader label="Learning your style..." className="w-full max-w-sm" />
      </div>
    );
  }

  const question = questions[index];

  return (
    <div className="grid min-h-screen place-items-center bg-ivory-50 dark:bg-charcoal-950 px-4">
      <div className="w-full max-w-sm">
        <p className="mb-6 text-center text-xs tracking-wide text-ink-600 dark:text-ivory-100/50">
          Quick style check · {index + 1} of {questions.length} today
        </p>
        {saving ? (
          <SkeletonLoader label="Saving your pick..." />
        ) : (
          <StyleGameCard key={`${question.loginNumber}-${question.questionIndex}`} question={question} onChoose={handleChoose} />
        )}
      </div>
    </div>
  );
}
