import StylePreference from "@/models/StylePreference";

function bump(map, key, delta) {
  if (!key) return;
  const k = key.toLowerCase().trim();
  const current = map.get(k) || 0;
  map.set(k, Math.max(-5, Math.min(5, current + delta)));
}

// tags: { color: [...], style: [...], fit: [...] }, delta positive to
// reinforce, negative to discourage.
export async function nudgePreferences(userId, tags = {}, delta = 1) {
  let prefs = await StylePreference.findOne({ user: userId });
  if (!prefs) prefs = new StylePreference({ user: userId });

  (tags.color || []).forEach((c) => bump(prefs.colorScores, c, delta));
  (tags.style || []).forEach((s) => bump(prefs.styleScores, s, delta));
  (tags.fit || []).forEach((f) => bump(prefs.fitScores, f, delta));

  regenerateSummary(prefs);
  await prefs.save();
  return prefs;
}

function topKeys(map, positive = true, n = 3) {
  return [...map.entries()]
    .filter(([, v]) => (positive ? v > 0 : v < 0))
    .sort((a, b) => (positive ? b[1] - a[1] : a[1] - b[1]))
    .slice(0, n)
    .map(([k]) => k.replace(/_/g, " "));
}

function regenerateSummary(prefs) {
  const prefers = [
    ...topKeys(prefs.colorScores, true, 2),
    ...topKeys(prefs.styleScores, true, 2),
    ...topKeys(prefs.fitScores, true, 2)
  ];
  const avoids = [
    ...topKeys(prefs.colorScores, false, 2),
    ...topKeys(prefs.styleScores, false, 2),
    ...topKeys(prefs.fitScores, false, 2)
  ];
  prefs.summary = { prefers, avoids };
}

export async function getPreferences(userId) {
  const prefs = await StylePreference.findOne({ user: userId });
  return prefs || new StylePreference({ user: userId });
}
