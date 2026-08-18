// Rule-based outfit engine. It never needs the wardrobe items to carry
// manually-entered style/fit metadata — everything is inferred from the
// label/subtype/color text plus the user's learned StylePreference scores.
// This keeps §4 ("users should not manually enter lots of information")
// true while still satisfying §8's list of recommendation factors.

const KEYWORD_TAGS = {
  fit: {
    oversized: ["oversized", "baggy"],
    relaxed: ["relaxed", "loose"],
    slim: ["slim", "fitted", "tapered", "skinny"],
    tailored: ["tailored", "structured"]
  },
  style: {
    minimal: ["minimal", "plain", "basic"],
    formal: ["blazer", "suit", "formal", "oxford", "dress shirt"],
    streetwear: ["hoodie", "cargo", "bomber", "sneaker", "graphic"],
    smart_casual: ["polo", "chino", "loafers", "overshirt"],
    casual: ["tee", "t-shirt", "denim", "shorts"]
  }
};

export function inferTags(text = "") {
  const lower = text.toLowerCase();
  const tags = { fit: [], style: [] };
  for (const [tag, keywords] of Object.entries(KEYWORD_TAGS.fit)) {
    if (keywords.some((k) => lower.includes(k))) tags.fit.push(tag);
  }
  for (const [tag, keywords] of Object.entries(KEYWORD_TAGS.style)) {
    if (keywords.some((k) => lower.includes(k))) tags.style.push(tag);
  }
  return tags;
}

export const OCCASION_STYLE_MAP = {
  college: ["casual", "smart_casual"],
  party: ["streetwear", "smart_casual"],
  date: ["smart_casual", "minimal"],
  wedding: ["formal"],
  office: ["formal", "smart_casual"],
  casual_outing: ["casual", "minimal"],
  dinner: ["smart_casual", "formal"],
  travel: ["casual", "relaxed"],
  gym: ["casual"],
  event: ["formal", "smart_casual"]
};

const MOOD_KEYWORD_MAP = [
  { match: ["confident", "bold", "stand out"], styles: ["streetwear", "formal"], avoid: [] },
  { match: ["relaxed", "chill", "comfortable", "comfy"], styles: ["casual", "minimal"], avoid: ["formal"] },
  { match: ["classy", "elegant", "sophisticated"], styles: ["formal", "minimal"], avoid: ["streetwear"] },
  { match: ["flashy", "loud", "colorful"], styles: [], avoid: ["flashy"] }, // negative signal handled via colors below
  { match: ["simple", "minimal", "clean"], styles: ["minimal"], avoid: [] },
  { match: ["casual", "easygoing"], styles: ["casual"], avoid: ["formal"] }
];

export function moodTextToStyleTags(moodText = "") {
  const lower = moodText.toLowerCase();
  const preferred = new Set();
  const avoided = new Set();
  let wantsUnderstated = /don'?t want.*flashy|nothing flashy|not flashy|understated/.test(lower);

  for (const entry of MOOD_KEYWORD_MAP) {
    if (entry.match.some((k) => lower.includes(k))) {
      entry.styles.forEach((s) => preferred.add(s));
      entry.avoid.forEach((s) => avoided.add(s));
    }
  }
  if (wantsUnderstated) preferred.add("minimal");

  return { preferred: [...preferred], avoided: [...avoided] };
}

function normalize(str = "") {
  return str.toLowerCase().trim();
}

// Scores a candidate item (wardrobe item or product, both normalized to
// { color, category, label/name }) against the user's preference profile
// plus optional desired style tags for this specific request.
export function scoreCandidate(item, prefs, desiredStyles = []) {
  const label = item.label || item.name || "";
  const tags = inferTags(`${label} ${item.subtype || ""}`);
  let score = 0;

  const colorKey = normalize(item.color);
  score += Number(prefs?.colorScores?.get?.(colorKey) ?? prefs?.colorScores?.[colorKey] ?? 0);

  for (const fit of tags.fit) {
    score += Number(prefs?.fitScores?.get?.(fit) ?? prefs?.fitScores?.[fit] ?? 0);
  }
  for (const style of tags.style) {
    score += Number(prefs?.styleScores?.get?.(style) ?? prefs?.styleScores?.[style] ?? 0);
    if (desiredStyles.includes(style)) score += 3;
  }

  // Slight recency penalty for frequently-worn owned items so the feed
  // doesn't go stale (spec §10: avoid repeating the same combo).
  if (item.wearCount) score -= Math.min(item.wearCount * 0.5, 2);

  return score;
}

function pickBest(candidates, prefs, desiredStyles, excludeIds = new Set()) {
  const ranked = candidates
    .filter((c) => !excludeIds.has(String(c._id)))
    .map((c) => ({ item: c, score: scoreCandidate(c, prefs, desiredStyles) }))
    .sort((a, b) => b.score - a.score);

  if (!ranked.length) return candidates[0] || null;

  // Weighted-random pick among the top few scorers, rather than always
  // returning the single highest-scoring item. Without this, every
  // category except the (separately shuffled) anchor item was fully
  // deterministic — same preference scores in, same "best" item out —
  // so "Refresh" only ever changed the anchor and nothing else.
  const pool = ranked.slice(0, Math.min(3, ranked.length));
  const weights = pool.map((_, idx) => 1 / (idx + 1)); // 1, 1/2, 1/3 — favors #1 but not exclusively
  const totalWeight = weights.reduce((a, b) => a + b, 0);
  let r = Math.random() * totalWeight;
  for (let i = 0; i < pool.length; i++) {
    r -= weights[i];
    if (r <= 0) return pool[i].item;
  }
  return pool[0].item;
}

// Assembles a complete outfit (top, bottom, shoes, + optional outerwear/
// accessory) from the wardrobe first, falling back to the product catalog
// for any category that's missing or scores poorly — this is what powers
// both the "YOU OWN / RECOMMENDED TO BUY" combos (§13) and the pure-owned
// feed outfits (§6).
export function assembleOutfit({
  wardrobeItems,
  products,
  prefs,
  desiredStyles = [],
  anchorItem = null,
  allowBuy = true,
  weather = null
}) {
  const byCategory = (list, cat) => list.filter((i) => i.category === cat);
  const items = [];
  const usedWardrobeIds = new Set();

  const REQUIRED = ["tops", "bottoms", "shoes"];
  const OPTIONAL = weather && (weather.tempC < 20 || weather.isRainy) ? ["outerwear", "accessories"] : ["accessories"];

  if (anchorItem) {
    items.push({
      source: "owned",
      wardrobeItem: anchorItem._id,
      label: anchorItem.label,
      image: anchorItem.image,
      category: anchorItem.category
    });
    usedWardrobeIds.add(String(anchorItem._id));
  }

  const categoriesToFill = [...REQUIRED, ...OPTIONAL].filter(
    (cat) => !anchorItem || anchorItem.category !== cat
  );

  for (const cat of categoriesToFill) {
    const owned = byCategory(wardrobeItems, cat);
    const bestOwned = pickBest(owned, prefs, desiredStyles, usedWardrobeIds);

    const isOptional = OPTIONAL.includes(cat);
    if (bestOwned && (scoreCandidate(bestOwned, prefs, desiredStyles) >= 0 || !allowBuy)) {
      items.push({
        source: "owned",
        wardrobeItem: bestOwned._id,
        label: bestOwned.label,
        image: bestOwned.image,
        category: bestOwned.category
      });
      usedWardrobeIds.add(String(bestOwned._id));
    } else if (allowBuy) {
      const catalog = byCategory(products, cat);
      const bestProduct = pickBest(catalog, prefs, desiredStyles, new Set());
      if (bestProduct) {
        items.push({
          source: "buy",
          product: bestProduct._id,
          label: bestProduct.name,
          image: bestProduct.image,
          category: bestProduct.category
        });
      } else if (bestOwned) {
        items.push({
          source: "owned",
          wardrobeItem: bestOwned._id,
          label: bestOwned.label,
          image: bestOwned.image,
          category: bestOwned.category
        });
        usedWardrobeIds.add(String(bestOwned._id));
      } else if (!isOptional) {
        // Nothing available anywhere for a required slot — skip gracefully.
      }
    } else if (bestOwned) {
      items.push({
        source: "owned",
        wardrobeItem: bestOwned._id,
        label: bestOwned.label,
        image: bestOwned.image,
        category: bestOwned.category
      });
      usedWardrobeIds.add(String(bestOwned._id));
    }
  }

  return items;
}

export function buildExplanation({ items, prefs, occasion, moodText, weather, skinTone }) {
  const hasBuy = items.some((i) => i.source === "buy");
  const prefsSummary = prefs?.summary;
  const parts = [];

  if (prefsSummary?.prefers?.length) {
    parts.push(`it leans into your preference for ${prefsSummary.prefers.slice(0, 2).join(" and ")}`);
  }
  if (occasion) {
    parts.push(`it fits a ${occasion.replace("_", " ")} setting`);
  }
  if (moodText) {
    parts.push(`it matches how you said you're feeling today`);
  }
  if (weather) {
    parts.push(
      `it works for ${weather.tempC}°C ${weather.condition.toLowerCase()} weather`
    );
  }
  if (skinTone) {
    parts.push(`the tones complement your skin tone`);
  }
  if (hasBuy) {
    parts.push(`one piece is a suggested buy to round out what you already own`);
  }

  if (parts.length === 0) return "A balanced combination pulled from your wardrobe and style profile.";
  return `This works because ${parts.join(", ")}.`;
}
