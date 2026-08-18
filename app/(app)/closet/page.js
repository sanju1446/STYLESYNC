"use client";

import { useEffect, useState } from "react";
import { Star } from "lucide-react";
import EmptyState from "@/components/EmptyState";
import { CardSkeleton } from "@/components/SkeletonLoader";

export default function ClosetPage() {
  const [tab, setTab] = useState("collection");
  const [entries, setEntries] = useState(null);

  useEffect(() => {
    load();
  }, [tab]);

  async function load() {
    setEntries(null);
    const res = await fetch(`/api/closet?tab=${tab}`);
    setEntries(await res.json());
  }

  async function rate(interactionId, stars) {
    await fetch("/api/ratings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ interactionId, stars })
    });
    setEntries((prev) =>
      prev.map((e) => (e.interactionId === interactionId ? { ...e, rating: stars } : e))
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 md:px-8 md:py-10">
      <h1 className="mb-6 font-display text-2xl">Closet</h1>

      <div className="mb-6 flex gap-2">
        {[{ id: "collection", label: "Collection" }, { id: "likes", label: "Likes" }].map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`rounded-full border px-5 py-1.5 text-sm transition-colors ${
              tab === t.id
                ? "border-brass-500 bg-brass-400/15 text-brass-600 dark:text-brass-300"
                : "border-ink-900/15 dark:border-ivory-100/15"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {entries === null ? (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {[...Array(4)].map((_, i) => <CardSkeleton key={i} />)}
        </div>
      ) : entries.length === 0 ? (
        <EmptyState title={tab === "collection" ? "Your outfit history will appear here." : "No saved looks yet."} />
      ) : (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {entries.map((entry) => (
            <div key={entry.interactionId} className="surface overflow-hidden">
              <div className="grid grid-cols-2 gap-0.5 bg-ink-900/5 dark:bg-ivory-100/5">
                {entry.outfit.items.slice(0, 4).map((item, idx) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img key={idx} src={item.image} alt={item.label} className="aspect-square w-full object-cover" />
                ))}
              </div>
              <div className="p-3">
                <p className="mb-1 truncate text-sm font-medium">
                  {entry.outfit.items.map((i) => i.label).join(" + ")}
                </p>
                {entry.dateWorn && (
                  <p className="mb-2 text-xs text-ink-600 dark:text-ivory-100/50">
                    Worn {new Date(entry.dateWorn).toLocaleDateString()}
                  </p>
                )}
                {tab === "collection" && (
                  <div className="flex gap-0.5">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <button key={s} onClick={() => rate(entry.interactionId, s)} aria-label={`Rate ${s} stars`}>
                        <Star
                          size={16}
                          className={s <= (entry.rating || 0) ? "fill-brass-400 text-brass-400" : "text-ink-600/30 dark:text-ivory-100/20"}
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
