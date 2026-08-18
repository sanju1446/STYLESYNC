"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import ThemeToggle from "@/components/ThemeToggle";
import { CardSkeleton } from "@/components/SkeletonLoader";

export default function ProfilePage() {
  const router = useRouter();
  const [me, setMe] = useState(null);
  const [stats, setStats] = useState(null);
  const [prefsSummary, setPrefsSummary] = useState(null);

  useEffect(() => {
    fetch("/api/auth/me").then((r) => r.json()).then(setMe);
    fetch("/api/wardrobe").then((r) => r.json()).then((items) => {
      const byCategory = items.reduce((acc, i) => {
        acc[i.category] = (acc[i.category] || 0) + 1;
        return acc;
      }, {});
      setStats({ total: items.length, byCategory });
    });
    fetch("/api/profile/preferences").then((r) => (r.ok ? r.json() : null)).then(setPrefsSummary).catch(() => {});
  }, []);

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
    router.refresh();
  }

  if (!me) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-10">
        <CardSkeleton />
      </div>
    );
  }

  const d = me.personalDetails || {};

  return (
    <div className="mx-auto max-w-2xl px-4 py-8 md:px-8 md:py-10">
      <div className="mb-8 flex items-center gap-4">
        {d.profilePicture ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={d.profilePicture} alt={me.name} className="h-16 w-16 rounded-full object-cover" />
        ) : (
          <div className="grid h-16 w-16 place-items-center rounded-full bg-brass-400/20 font-display text-xl text-brass-600 dark:text-brass-300">
            {me.name?.[0]}
          </div>
        )}
        <div>
          <h1 className="font-display text-xl">{me.name}</h1>
          <p className="text-sm text-ink-600 dark:text-ivory-100/50">{me.email}</p>
        </div>
      </div>

      <div className="surface mb-5 p-5">
        <h2 className="mb-3 text-sm font-medium tracking-wide text-ink-600 dark:text-ivory-100/50">PERSONAL DETAILS</h2>
        <dl className="grid grid-cols-2 gap-y-2 text-sm">
          <Detail label="Age" value={d.age} />
          <Detail label="Gender" value={d.gender?.replace(/_/g, " ")} />
          <Detail label="Height" value={d.heightCm && `${d.heightCm} cm`} />
          <Detail label="Weight" value={d.weightKg && `${d.weightKg} kg`} />
          <Detail label="Body type" value={d.bodyType?.replace(/_/g, " ")} />
          <Detail label="Skin tone" value={d.skinTone?.replace(/_/g, " ")} />
          <Detail label="Top size" value={d.clothingSizeTop} />
          <Detail label="Bottom size" value={d.clothingSizeBottom} />
          <Detail label="Shoe size" value={d.shoeSize} />
        </dl>
      </div>

      {stats && (
        <div className="surface mb-5 p-5">
          <h2 className="mb-3 text-sm font-medium tracking-wide text-ink-600 dark:text-ivory-100/50">WARDROBE STATISTICS</h2>
          <p className="mb-2 text-sm">{stats.total} wardrobe items</p>
          <div className="flex flex-wrap gap-2 text-xs">
            {Object.entries(stats.byCategory).map(([cat, count]) => (
              <span key={cat} className="rounded-full border border-ink-900/10 dark:border-ivory-100/10 px-3 py-1 capitalize">
                {count} {cat}
              </span>
            ))}
          </div>
        </div>
      )}

      {prefsSummary?.summary && (
        <div className="surface mb-5 p-5">
          <h2 className="mb-3 text-sm font-medium tracking-wide text-ink-600 dark:text-ivory-100/50">YOUR STYLE PROFILE</h2>
          {prefsSummary.summary.prefers?.length > 0 && (
            <p className="mb-1 text-sm">
              <span className="text-ink-600 dark:text-ivory-100/50">Prefers: </span>
              {prefsSummary.summary.prefers.join(", ")}
            </p>
          )}
          {prefsSummary.summary.avoids?.length > 0 && (
            <p className="text-sm">
              <span className="text-ink-600 dark:text-ivory-100/50">Avoids: </span>
              {prefsSummary.summary.avoids.join(", ")}
            </p>
          )}
        </div>
      )}

      <div className="surface flex items-center justify-between p-5">
        <span className="text-sm font-medium">Theme</span>
        <ThemeToggle />
      </div>

      <button onClick={logout} className="btn-secondary mt-6 w-full text-sm">
        Log out
      </button>
    </div>
  );
}

function Detail({ label, value }) {
  return (
    <div>
      <dt className="text-xs text-ink-600 dark:text-ivory-100/40">{label}</dt>
      <dd className="capitalize">{value || "—"}</dd>
    </div>
  );
}
