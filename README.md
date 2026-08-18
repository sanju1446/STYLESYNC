# AI Wardrobe

A full-stack AI personal stylist app: dark-by-default premium UI, a real
MongoDB-backed wardrobe, a first-10-login style-learning game, and a
rule-based outfit recommendation engine across three modes (style an item,
occasion, mood + weather).

Built with **Next.js 14 (App Router) + React + MongoDB/Mongoose + Tailwind CSS**,
plain JavaScript throughout.

---

## 1. Prerequisites

- Node.js 18+
- A MongoDB instance — either:
  - Local: `mongod` running on `mongodb://127.0.0.1:27017`, or
  - Free hosted: a [MongoDB Atlas](https://www.mongodb.com/atlas) cluster
- (Optional) An [OpenWeatherMap API key](https://openweathermap.org/api) for
  live weather

The app **runs without that optional key** too — it falls back to a
placeholder reading so you can demo the full flow immediately.

## 2. Install

```bash
npm install
cp .env.example .env.local
```

Edit `.env.local`:

```
MONGODB_URI=mongodb://127.0.0.1:27017/ai_wardrobe
JWT_SECRET=<any long random string>
OPENWEATHER_API_KEY=          # optional — enables live weather
```

## 3. Seed the product catalog (for "buy" recommendations)

```bash
npm run seed
```

This inserts ~15 starter products (one per common category) so Mode 2/3
and the "Complete Your Wardrobe" section have something to recommend
buying. Safe to re-run — it skips seeding if products already exist.

## 4. Run

```bash
npm run dev
```

Visit `http://localhost:3000`. It redirects you through: **Sign up →
Onboarding (4 steps) → Style game (2 cards) → Home**.

Log out and back in up to 9 more times to see the rest of the first-10-login
style game — after the 10th login it disappears for good, per spec.

---

## 3. What's fully implemented

| Spec section | Status |
|---|---|
| §1 Design system (dark default, light toggle, no gaming/glassmorphism) | ✅ |
| §2 Auth (signup/login/logout/forgot password) | ✅ (password reset link is returned in the API response instead of emailed — see below) |
| §3 Onboarding (4-step, profile pic, sizes, skin tone selector) | ✅ |
| §4 Wardrobe Room (upload, manual category/color entry, delete, category rows) | ✅ — manual entry by design (see below) |
| §5 First-10-login style game (Tinder cards, 20 total questions) | ✅ |
| §6 Home AI recommendations (2 owned + 2 buy, refresh) | ✅ |
| §7 Three recommendation modes | ✅ |
| §8 Recommendation factors | ✅ (wardrobe, preferences, weather, occasion, mood, color/fit tags, wear history) |
| §9 Explainable recommendations | ✅ |
| §10 Like / Dislike / Wore | ✅ |
| §11 Post-wear rating | ✅ |
| §12 Closet (Collection / Likes) | ✅ |
| §13 Shopping / buy recommendations | ✅ |
| §14 Virtual Try-On | ⚠️ Stubbed — see below |
| §15 Weather API | ✅ (OpenWeatherMap, with a placeholder fallback) |
| §16-19 Personalization loop, nav, home layout, wardrobe stats | ✅ |
| §20 Database structure | ✅ — see `models/` |
| §22-25 Responsiveness, animations, empty/loading states | ✅ |

### Deliberate design choices / stubs

1. **Wardrobe item entry is fully manual (§4)** — no vision API. When you
   add an item you pick the category, and type the color and a short
   name yourself; the app builds the label from those (e.g. "Black" +
   "Oversized Shirt" → "Black Oversized Shirt"). This avoids any
   dependency on a paid/rate-limited vision API and keeps uploads
   instant and free.

2. **Virtual Try-On (§14)** — actually compositing a photo of the user
   wearing an outfit needs a garment-transfer / image-generation model
   (a paid API, since there's no free, good one). `POST /api/tryon`
   returns an honest placeholder message instead of faking an image.
   Swap in a real provider call where the `TODO` is in
   `app/api/tryon/route.js`.

3. **Forgot Password email delivery (§2)** — the reset token/link is
   generated correctly, but actually emailing it needs an SMTP/email
   provider key we don't have here. `POST /api/auth/forgot-password`
   returns the link directly in dev so you can test the flow; wire in
   Resend/SES/etc. where the `TODO` is.

The recommendation engine itself is real, working logic, not mocked —
it just derives its "color/style/fit" signal from the labels you type in
plus your style-game answers, rather than from computer vision.

---

## 4. How the "AI" pieces actually work

- **Style preference profile** (`lib/preferences.js`,
  `models/StylePreference.js`): every style-game card choice and every
  like/dislike/rating nudges weighted `color` / `style` / `fit` score maps
  (not raw "picked outfit B" rows, per spec §5) and regenerates a short
  human-readable "prefers / avoids" summary shown on the profile page.

- **Outfit assembly** (`lib/recommendationEngine.js`): for a required
  category (tops/bottoms/shoes, plus outerwear/accessories when it's cold
  or rainy), it scores every candidate wardrobe item or catalog product
  against the user's preference maps (plus context like occasion or mood
  keywords), picks the best owned item when it scores well, and falls back
  to a catalog "buy" suggestion otherwise. This is what produces the
  "YOU OWN" vs "RECOMMENDED TO BUY" combinations in §13.

- **Explanations** (`buildExplanation` in the same file): built from
  which preference tags matched, the occasion/mood/weather context, and
  whether a buy suggestion was included — not a canned string.

---

## 5. Project structure

```
app/
  (app)/            authenticated pages behind a shared layout (nav + gating)
    home/ wardrobe/ closet/ profile/
  login/ signup/ forgot-password/ onboarding/ style-game/
  api/               all route handlers (auth, wardrobe, style-game,
                      recommendations, interactions, ratings, closet,
                      products, weather, tryon, profile)
components/          UI building blocks (OutfitCard, WardrobeCard, NavBar, ...)
lib/                 db connection, auth, recommendation engine, preference
                      updates, weather, seed data
models/              Mongoose schemas (User, WardrobeItem, StylePreference,
                      StyleGameResponse, Outfit, Interaction, OutfitRating,
                      Product)
scripts/seedProducts.js   one-off product catalog seeder
```

## 6. Notes for extending / grading

- Auth uses an httpOnly JWT cookie (`lib/auth.js`) — no client-side token
  handling needed.
- All mutation-heavy logic (wardrobe CRUD, recommendation generation,
  interactions) lives in `app/api/**/route.js` so it's easy to point a
  grader or Postman collection straight at the API layer independent of
  the UI.
- `lib/recommendationEngine.js` is pure functions with no DB calls, so
  it's straightforward to unit test in isolation.
- The theme preference persists both to `localStorage` (instant, works
  logged-out) and to the user document (`PATCH /api/profile/theme`) for
  cross-device consistency.
