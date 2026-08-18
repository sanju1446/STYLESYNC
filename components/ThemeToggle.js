"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

export default function ThemeToggle({ compact = false }) {
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains("dark"));
  }, []);

  async function toggle() {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");

    // Best-effort sync so the theme persists across devices too.
    try {
      await fetch("/api/profile/theme", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ theme: next ? "dark" : "light" })
      });
    } catch {
      // Offline or logged out — localStorage still covers this device.
    }
  }

  return (
    <button
      onClick={toggle}
      aria-label="Toggle theme"
      className={
        compact
          ? "grid h-9 w-9 place-items-center rounded-full border border-ink-900/15 dark:border-ivory-100/15 hover:border-brass-500 dark:hover:border-brass-400 transition-colors"
          : "flex items-center gap-2 rounded-full border border-ink-900/15 dark:border-ivory-100/15 px-4 py-2 text-sm hover:border-brass-500 dark:hover:border-brass-400 transition-colors"
      }
    >
      {isDark ? <Moon size={16} /> : <Sun size={16} />}
      {!compact && <span>{isDark ? "Dark" : "Light"}</span>}
    </button>
  );
}
