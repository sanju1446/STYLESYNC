export async function getWeather({ lat, lon, city }) {
  const apiKey = process.env.OPENWEATHER_API_KEY;

  if (!apiKey) {
    // Safe fallback so the recommendation engine and UI still work
    // without a configured key.
    return {
      tempC: 27,
      condition: "Clear",
      humidity: 50,
      isRainy: false,
      city: city || "Your area",
      warning:
        "OPENWEATHER_API_KEY not set — showing placeholder weather. Add a key in .env.local for live data."
    };
  }

  const url =
    lat != null && lon != null
      ? `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`
      : `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
          city || "Hyderabad"
        )}&units=metric&appid=${apiKey}`;

  const res = await fetch(url, { cache: "no-store" });
  if (!res.ok) throw new Error(`Weather API error (${res.status})`);
  const data = await res.json();

  const condition = data.weather?.[0]?.main || "Clear";
  return {
    tempC: Math.round(data.main?.temp ?? 27),
    condition,
    humidity: data.main?.humidity ?? 50,
    isRainy: /rain|drizzle|thunderstorm/i.test(condition),
    city: data.name || city || "Your area"
  };
}
