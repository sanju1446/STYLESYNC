"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronLeft, ChevronRight, UploadCloud } from "lucide-react";

const BODY_TYPES = [
  { id: "slim", label: "Slim" },
  { id: "athletic", label: "Athletic" },
  { id: "average", label: "Average" },
  { id: "curvy", label: "Curvy" },
  { id: "plus_size", label: "Plus size" },
  { id: "broad", label: "Broad" },
  { id: "petite", label: "Petite" }
];

const SKIN_TONES = [
  { id: "porcelain", hex: "#F5DFCB" },
  { id: "fair", hex: "#EAC6A4" },
  { id: "light_medium", hex: "#D8AC82" },
  { id: "medium", hex: "#BC8A62" },
  { id: "tan", hex: "#9C6B45" },
  { id: "deep", hex: "#6E4530" },
  { id: "ebony", hex: "#40281B" }
];

const TOTAL_STEPS = 4;

function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export default function OnboardingPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    profilePicture: "",
    age: "",
    gender: "",
    heightCm: "",
    weightKg: "",
    bodyType: "",
    skinTone: "",
    clothingSizeTop: "",
    clothingSizeBottom: "",
    shoeSize: "",
    notes: ""
  });

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  async function handlePhoto(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    update("profilePicture", await fileToDataUrl(file));
  }

  function canAdvance() {
    if (step === 1) return form.age && form.gender;
    if (step === 2) return form.heightCm && form.weightKg && form.bodyType;
    if (step === 3) return !!form.skinTone;
    return true;
  }

  async function handleFinish() {
    setSaving(true);
    setError("");
    try {
      const res = await fetch("/api/onboarding", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not save your details.");
      router.push("/style-game");
      router.refresh();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="grid min-h-screen place-items-center bg-ivory-50 dark:bg-charcoal-950 px-4 py-10">
      <div className="w-full max-w-md animate-fadeUp">
        <p className="mb-2 text-center text-xs font-medium tracking-wide text-brass-600 dark:text-brass-300">
          Step {step} of {TOTAL_STEPS}
        </p>
        <div className="mb-8 h-1 w-full overflow-hidden rounded-full bg-ink-900/10 dark:bg-ivory-100/10">
          <div
            className="h-full rounded-full bg-brass-400 transition-all duration-300"
            style={{ width: `${(step / TOTAL_STEPS) * 100}%` }}
          />
        </div>

        <div className="surface p-6">
          {step === 1 && (
            <div className="flex flex-col gap-4">
              <h2 className="font-display text-xl">Let's start with the basics</h2>
              <label className="mx-auto flex h-24 w-24 cursor-pointer items-center justify-center overflow-hidden rounded-full border border-dashed border-ink-900/20 dark:border-ivory-100/20 text-ink-600 dark:text-ivory-100/50 hover:border-brass-500">
                {form.profilePicture ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={form.profilePicture} alt="Profile" className="h-full w-full object-cover" />
                ) : (
                  <UploadCloud size={20} />
                )}
                <input type="file" accept="image/*" className="hidden" onChange={handlePhoto} />
              </label>
              <input
                type="number"
                placeholder="Age"
                className="input-field"
                value={form.age}
                onChange={(e) => update("age", e.target.value)}
              />
              <div className="grid grid-cols-2 gap-2">
                {["woman", "man", "nonbinary", "prefer_not_to_say"].map((g) => (
                  <button
                    key={g}
                    onClick={() => update("gender", g)}
                    className={`rounded-full border px-3 py-2 text-sm capitalize transition-colors ${
                      form.gender === g
                        ? "border-brass-500 bg-brass-400/15 text-brass-600 dark:text-brass-300"
                        : "border-ink-900/15 dark:border-ivory-100/15"
                    }`}
                  >
                    {g.replace(/_/g, " ")}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="flex flex-col gap-4">
              <h2 className="font-display text-xl">Your fit profile</h2>
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="number"
                  placeholder="Height (cm)"
                  className="input-field"
                  value={form.heightCm}
                  onChange={(e) => update("heightCm", e.target.value)}
                />
                <input
                  type="number"
                  placeholder="Weight (kg)"
                  className="input-field"
                  value={form.weightKg}
                  onChange={(e) => update("weightKg", e.target.value)}
                />
              </div>
              <p className="text-xs text-ink-600 dark:text-ivory-100/50">Body type</p>
              <div className="grid grid-cols-2 gap-2">
                {BODY_TYPES.map((b) => (
                  <button
                    key={b.id}
                    onClick={() => update("bodyType", b.id)}
                    className={`rounded-full border px-3 py-2 text-sm transition-colors ${
                      form.bodyType === b.id
                        ? "border-brass-500 bg-brass-400/15 text-brass-600 dark:text-brass-300"
                        : "border-ink-900/15 dark:border-ivory-100/15"
                    }`}
                  >
                    {b.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="flex flex-col gap-4">
              <h2 className="font-display text-xl">Which shade is closest to your skin tone?</h2>
              <div className="flex flex-wrap justify-center gap-3">
                {SKIN_TONES.map((tone) => (
                  <button
                    key={tone.id}
                    onClick={() => update("skinTone", tone.id)}
                    aria-label={tone.id}
                    className={`h-12 w-12 rounded-full border-2 transition-transform ${
                      form.skinTone === tone.id ? "border-brass-500 scale-110" : "border-transparent"
                    }`}
                    style={{ backgroundColor: tone.hex }}
                  />
                ))}
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="flex flex-col gap-4">
              <h2 className="font-display text-xl">Sizing</h2>
              <div className="grid grid-cols-2 gap-3">
                <input
                  placeholder="Top size (e.g. M)"
                  className="input-field"
                  value={form.clothingSizeTop}
                  onChange={(e) => update("clothingSizeTop", e.target.value)}
                />
                <input
                  placeholder="Bottom size (e.g. 32)"
                  className="input-field"
                  value={form.clothingSizeBottom}
                  onChange={(e) => update("clothingSizeBottom", e.target.value)}
                />
              </div>
              <input
                placeholder="Shoe size"
                className="input-field"
                value={form.shoeSize}
                onChange={(e) => update("shoeSize", e.target.value)}
              />
              <textarea
                placeholder="Anything else useful for sizing? (optional)"
                className="input-field min-h-20"
                value={form.notes}
                onChange={(e) => update("notes", e.target.value)}
              />
            </div>
          )}

          {error && <p className="mt-3 text-xs text-red-500">{error}</p>}

          <div className="mt-6 flex items-center justify-between">
            <button
              onClick={() => setStep((s) => Math.max(1, s - 1))}
              disabled={step === 1}
              className="flex items-center gap-1 text-sm text-ink-600 dark:text-ivory-100/60 disabled:opacity-0"
            >
              <ChevronLeft size={16} /> Back
            </button>

            {step < TOTAL_STEPS ? (
              <button
                onClick={() => setStep((s) => Math.min(TOTAL_STEPS, s + 1))}
                disabled={!canAdvance()}
                className="btn-primary"
              >
                Next <ChevronRight size={16} />
              </button>
            ) : (
              <button onClick={handleFinish} disabled={saving} className="btn-primary">
                {saving ? "Saving..." : "Finish"}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
