"use client";

import { useEffect, useState } from "react";
import { RefreshCw, Shirt, CalendarDays, Wand2 } from "lucide-react";
import OutfitCard from "@/components/OutfitCard";
import WeatherWidget from "@/components/WeatherWidget";
import EmptyState from "@/components/EmptyState";
import { CardSkeleton } from "@/components/SkeletonLoader";

const OCCASIONS = ["college", "party", "date", "wedding", "office", "casual_outing", "dinner", "travel", "gym", "event"];

export default function HomePage() {
  const [feed, setFeed] = useState(null);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState("");
  const [activeMode, setActiveMode] = useState(null); // "style" | "occasion" | "mood"
  const [wardrobeItems, setWardrobeItems] = useState([]);
  const [moodText, setMoodText] = useState("");
  const [modeResult, setModeResult] = useState(null);
  const [modeLoading, setModeLoading] = useState(false);

  useEffect(() => {
    fetch("/api/auth/me").then((r) => r.json()).then((d) => setName(d.name));
    loadFeed();
  }, []);

  async function loadFeed() {
    setLoading(true);
    const res = await fetch("/api/recommendations/feed");
    const data = await res.json();
    setFeed(data);
    setLoading(false);
  }

  async function openStyleItem() {
    setActiveMode("style");
    setModeResult(null);
    if (!wardrobeItems.length) {
      const res = await fetch("/api/wardrobe");
      setWardrobeItems(await res.json());
    }
  }

  async function styleItem(itemId) {
    setModeLoading(true);
    try {
      const res = await fetch("/api/recommendations/style-item", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ itemId })
      });
      setModeResult(await res.json());
    } finally {
      setModeLoading(false);
    }
  }

  async function chooseOccasion(occasion) {
    setModeLoading(true);
    setModeResult(null);
    try {
      const res = await fetch("/api/recommendations/occasion", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ occasion })
      });
      setModeResult(await res.json());
    } finally {
      setModeLoading(false);
    }
  }

  async function submitMood(e) {
    e.preventDefault();
    setModeLoading(true);
    setModeResult(null);
    try {
      const res = await fetch("/api/recommendations/mood", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ moodText })
      });
      setModeResult(await res.json());
    } finally {
      setModeLoading(false);
    }
  }

  async function handleInteraction(outfitId, type) {
    await fetch("/api/interactions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ outfitId, type })
    });
  }

  async function handleTryOn(outfitId) {
    const res = await fetch("/api/tryon", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ outfitId })
    });
    return res.json();
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 md:px-8 md:py-10">
      <div className="mb-6 flex flex-col gap-2">
        <h1 className="font-display text-2xl">Good day, {name || "there"}</h1>
        {feed?.weather && <WeatherWidget weather={feed.weather} />}
        <p className="mt-1 font-display text-lg italic text-ink-600 dark:text-ivory-100/60">
          What are we dressing for today?
        </p>
      </div>

      <div className="mb-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <ModeButton icon={Shirt} label="Style an Item" onClick={openStyleItem} active={activeMode === "style"} />
        <ModeButton icon={CalendarDays} label="Choose Occasion" onClick={() => { setActiveMode("occasion"); setModeResult(null); }} active={activeMode === "occasion"} />
        <ModeButton icon={Wand2} label="Tell Us Your Mood" onClick={() => { setActiveMode("mood"); setModeResult(null); }} active={activeMode === "mood"} />
      </div>

      {activeMode === "style" && (
        <div className="surface mb-8 p-5">
          <p className="mb-3 text-sm font-medium">Pick an item to style</p>
          {wardrobeItems.length === 0 ? (
            <p className="text-xs text-ink-600 dark:text-ivory-100/50">Add items to your Wardrobe Room first.</p>
          ) : (
            <div className="flex gap-3 overflow-x-auto pb-2">
              {wardrobeItems.map((item) => (
                <button key={item._id} onClick={() => styleItem(item._id)} className="shrink-0 overflow-hidden rounded-xl2 border border-ink-900/10 dark:border-ivory-100/10 hover:border-brass-500">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={item.image} alt={item.label} className="h-24 w-24 object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {activeMode === "occasion" && (
        <div className="surface mb-8 p-5">
          <p className="mb-3 text-sm font-medium">Where are you headed?</p>
          <div className="flex flex-wrap gap-2">
            {OCCASIONS.map((o) => (
              <button key={o} onClick={() => chooseOccasion(o)} className="rounded-full border border-ink-900/15 dark:border-ivory-100/15 px-4 py-2 text-sm capitalize hover:border-brass-500">
                {o.replace("_", " ")}
              </button>
            ))}
          </div>
        </div>
      )}

      {activeMode === "mood" && (
        <form onSubmit={submitMood} className="surface mb-8 flex flex-col gap-3 p-5">
          <p className="text-sm font-medium">How are you feeling today?</p>
          <textarea
            className="input-field min-h-20"
            placeholder="e.g. I want something relaxed, nothing flashy."
            value={moodText}
            onChange={(e) => setMoodText(e.target.value)}
          />
          <button type="submit" className="btn-primary self-start text-sm">Get my outfit</button>
        </form>
      )}

      {modeLoading && (
        <div className="mb-8 max-w-xs">
          <CardSkeleton />
        </div>
      )}

      {modeResult && !modeLoading && (
        <div className="mb-10 max-w-xs">
          <OutfitCard outfit={modeResult} onInteraction={handleInteraction} onTryOn={handleTryOn} />
        </div>
      )}

      <div className="mb-4 flex items-center justify-between">
        <h2 className="font-display text-lg">Recommended For You</h2>
        <button onClick={loadFeed} className="flex items-center gap-1.5 text-sm text-ink-600 dark:text-ivory-100/60 hover:text-brass-500">
          <RefreshCw size={14} /> Refresh
        </button>
      </div>

      {loading ? (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {[...Array(4)].map((_, i) => <CardSkeleton key={i} />)}
        </div>
      ) : feed?.wardrobeCount === 0 ? (
        <EmptyState title="Your wardrobe is looking a little empty." action={<a href="/wardrobe" className="btn-primary text-sm">Add Your First Item</a>} />
      ) : (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {feed?.ownedOutfits?.map((o) => (
            <OutfitCard key={o._id} outfit={o} onInteraction={handleInteraction} onTryOn={handleTryOn} />
          ))}
        </div>
      )}

      {!loading && feed?.buyOutfits?.length > 0 && (
        <>
          <h2 className="mb-4 mt-10 font-display text-lg">Complete Your Wardrobe</h2>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {feed.buyOutfits.map((o) => (
              <OutfitCard key={o._id} outfit={o} onInteraction={handleInteraction} onTryOn={handleTryOn} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function ModeButton({ icon: Icon, label, onClick, active }) {
  return (
    <button
      onClick={onClick}
      className={`surface flex flex-col items-center gap-2 p-5 transition-colors ${
        active ? "border-brass-500" : "hover:border-brass-500/60"
      }`}
    >
      <Icon size={20} className="text-brass-500 dark:text-brass-400" />
      <span className="text-sm font-medium">{label}</span>
    </button>
  );
}
