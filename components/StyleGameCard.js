"use client";

import { useState } from "react";

export default function StyleGameCard({ question, onChoose }) {
  const [chosenId, setChosenId] = useState(null);

  function choose(option) {
    setChosenId(option.id);
    setTimeout(() => onChoose(option), 220);
  }

  return (
    <div className="animate-fadeUp">
      <p className="mb-5 text-center font-display text-xl">{question.prompt}</p>
      <div className="grid grid-cols-2 gap-3">
        {question.options.map((option) => (
          <button
            key={option.id}
            onClick={() => choose(option)}
            className={`overflow-hidden rounded-xl2 border-2 transition-all duration-200 ${
              chosenId === option.id
                ? "border-brass-500 scale-95"
                : "border-transparent hover:border-brass-400/60"
            }`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={option.image} alt="Outfit option" className="aspect-[3/4] w-full object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
}
