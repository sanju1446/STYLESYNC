"use client";

import { useState } from "react";
import { Heart, ThumbsDown, CheckCircle2, Sparkles, RefreshCw } from "lucide-react";

export default function OutfitCard({ outfit, onInteraction, onTryOn }) {
  const [pending, setPending] = useState(null);
  const [liked, setLiked] = useState(outfit.liked || false);
  const [disliked, setDisliked] = useState(outfit.disliked || false);
  const [worn, setWorn] = useState(outfit.worn || false);
  const [tryOnLoading, setTryOnLoading] = useState(false);
  const [tryOnResult, setTryOnResult] = useState(null);

  async function handle(type) {
    setPending(type);
    try {
      await onInteraction?.(outfit._id, type);
      if (type === "like") { setLiked(true); setDisliked(false); }
      if (type === "dislike") { setDisliked(true); setLiked(false); }
      if (type === "wore") setWorn(true);
    } finally {
      setPending(null);
    }
  }

  async function handleTryOn() {
    setTryOnLoading(true);
    try {
      const result = await onTryOn?.(outfit._id);
      setTryOnResult(result);
    } finally {
      setTryOnLoading(false);
    }
  }

  return (
    <div className="surface flex flex-col overflow-hidden animate-fadeUp">
      <div className="grid grid-cols-2 gap-0.5 bg-ink-900/5 dark:bg-ivory-100/5">
        {outfit.items.slice(0, 4).map((item, idx) => (
          <div key={idx} className="relative aspect-square overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={item.image}
              alt={item.label}
              className="h-full w-full object-cover"
            />
            <span
              className={`absolute left-1.5 top-1.5 rounded-full px-2 py-0.5 text-[10px] font-medium tracking-wide ${
                item.source === "buy"
                  ? "bg-brass-400 text-charcoal-950"
                  : "bg-charcoal-950/80 text-ivory-100"
              }`}
            >
              {item.source === "buy" ? "BUY" : "YOURS"}
            </span>
          </div>
        ))}
      </div>

      <div className="flex flex-1 flex-col gap-3 p-4">
        <p className="text-sm font-medium leading-snug">
          {outfit.items.map((i) => i.label).join(" + ")}
        </p>

        {outfit.explanation && (
          <p className="flex gap-1.5 text-xs text-ink-600 dark:text-ivory-100/55">
            <Sparkles size={13} className="mt-0.5 shrink-0 text-brass-500 dark:text-brass-400" />
            {outfit.explanation}
          </p>
        )}

        <div className="mt-1 flex items-center gap-2">
          <button
            disabled={pending === "like"}
            onClick={() => handle("like")}
            className={`grid h-9 w-9 place-items-center rounded-full border transition-colors ${
              liked
                ? "border-brass-500 bg-brass-400/15 text-brass-600 dark:text-brass-300"
                : "border-ink-900/15 dark:border-ivory-100/15 hover:border-brass-500"
            }`}
            aria-label="Like"
          >
            <Heart size={15} fill={liked ? "currentColor" : "none"} />
          </button>
          <button
            disabled={pending === "dislike"}
            onClick={() => handle("dislike")}
            className={`grid h-9 w-9 place-items-center rounded-full border transition-colors ${
              disliked
                ? "border-ink-900/40 bg-ink-900/10 dark:border-ivory-100/40 dark:bg-ivory-100/10"
                : "border-ink-900/15 dark:border-ivory-100/15 hover:border-ink-900/40"
            }`}
            aria-label="Dislike"
          >
            <ThumbsDown size={15} />
          </button>
          <button
            disabled={pending === "wore" || worn}
            onClick={() => handle("wore")}
            className={`flex h-9 flex-1 items-center justify-center gap-1.5 rounded-full border text-xs font-medium transition-colors ${
              worn
                ? "border-green-600/40 bg-green-600/10 text-green-700 dark:text-green-400"
                : "border-ink-900/15 dark:border-ivory-100/15 hover:border-brass-500"
            }`}
          >
            <CheckCircle2 size={14} /> {worn ? "Worn" : "Mark as worn"}
          </button>
        </div>

        <button
          onClick={handleTryOn}
          disabled={tryOnLoading}
          className="btn-secondary w-full text-xs py-2"
        >
          {tryOnLoading ? (
            <>
              <RefreshCw size={13} className="animate-spin" /> Creating your virtual look...
            </>
          ) : (
            "Try It On"
          )}
        </button>

        {tryOnResult && (
          <div className="mt-1 rounded-lg border border-brass-500/30 bg-brass-400/10 p-3 text-xs text-ink-600 dark:text-ivory-100/70">
            {tryOnResult.note}
          </div>
        )}
      </div>
    </div>
  );
}
