"use client";

import { Cloud, CloudRain, Sun, CloudSun } from "lucide-react";

const ICONS = {
  Clear: Sun,
  Clouds: Cloud,
  Rain: CloudRain,
  Drizzle: CloudRain,
  Thunderstorm: CloudRain
};

export default function WeatherWidget({ weather }) {
  if (!weather) return null;
  const Icon = ICONS[weather.condition] || CloudSun;

  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-ink-900/10 dark:border-ivory-100/10 px-4 py-1.5 text-sm text-ink-600 dark:text-ivory-100/70">
      <Icon size={16} className="text-brass-500 dark:text-brass-400" />
      <span>
        {weather.tempC}°C · {weather.condition} · {weather.city}
      </span>
    </div>
  );
}
