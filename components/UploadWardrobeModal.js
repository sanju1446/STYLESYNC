"use client";

import { useRef, useState, useEffect } from "react";
import { X, UploadCloud } from "lucide-react";

const CATEGORIES = [
  { id: "tops", label: "Tops" },
  { id: "bottoms", label: "Bottoms" },
  { id: "shoes", label: "Shoes" },
  { id: "outerwear", label: "Outerwear" },
  { id: "accessories", label: "Accessories" }
];

function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

// Fully manual entry — the person uploads a photo and tells us the
// category, color, and a short name themselves. No auto-detection.
export default function UploadWardrobeModal({ open, onClose, onAdded, initialCategory = "tops" }) {
  const inputRef = useRef(null);
  const [preview, setPreview] = useState(null);
  const [category, setCategory] = useState(initialCategory);
  const [color, setColor] = useState("");
  const [subtype, setSubtype] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  // Keep the category preselected to whichever row's "Add" button was
  // pressed, but still let the person change it inside the modal.
  useEffect(() => {
    if (open) setCategory(initialCategory);
  }, [open, initialCategory]);

  if (!open) return null;

  async function handleFile(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setError("");
    setPreview(await fileToDataUrl(file));
  }

  function reset() {
    setPreview(null);
    setColor("");
    setSubtype("");
    setError("");
    if (inputRef.current) inputRef.current.value = "";
  }

  async function handleSave() {
    if (!preview) {
      setError("Add a photo first.");
      return;
    }
    if (!color.trim() || !subtype.trim()) {
      setError("Fill in both color and item name.");
      return;
    }

    setSaving(true);
    setError("");
    const label = `${color.trim()} ${subtype.trim()}`.trim();

    try {
      const res = await fetch("/api/wardrobe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          image: preview,
          category,
          subtype: subtype.trim(),
          color: color.trim(),
          label
        })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not save item");
      onAdded(data);
      reset();
      onClose();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-charcoal-950/60 backdrop-blur-sm px-4">
      <div className="surface w-full max-w-sm p-6 animate-fadeUp">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="font-display text-lg">Add to Wardrobe Room</h3>
          <button onClick={() => { reset(); onClose(); }} aria-label="Close">
            <X size={18} />
          </button>
        </div>

        {!preview ? (
          <label className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl2 border border-dashed border-ink-900/20 dark:border-ivory-100/20 px-6 py-14 text-center text-sm text-ink-600 dark:text-ivory-100/60 hover:border-brass-500 transition-colors">
            <UploadCloud size={22} />
            Tap to upload a photo of one item
            <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={handleFile} />
          </label>
        ) : (
          <div className="flex flex-col gap-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={preview} alt="Preview" className="mx-auto h-40 w-40 rounded-xl2 object-cover" />

            <div>
              <p className="mb-1.5 text-xs text-ink-600 dark:text-ivory-100/50">Category</p>
              <div className="grid grid-cols-3 gap-2">
                {CATEGORIES.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setCategory(c.id)}
                    className={`rounded-full border px-2 py-1.5 text-xs transition-colors ${
                      category === c.id
                        ? "border-brass-500 bg-brass-400/15 text-brass-600 dark:text-brass-300"
                        : "border-ink-900/15 dark:border-ivory-100/15"
                    }`}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            </div>

            <input
              placeholder="Color (e.g. Black)"
              className="input-field"
              value={color}
              onChange={(e) => setColor(e.target.value)}
            />
            <input
              placeholder="Item name (e.g. Oversized Shirt)"
              className="input-field"
              value={subtype}
              onChange={(e) => setSubtype(e.target.value)}
            />

            {error && <p className="text-center text-xs text-red-500">{error}</p>}

            <div className="flex gap-2">
              <button className="btn-secondary flex-1 text-sm" onClick={reset} type="button">
                Retake
              </button>
              <button className="btn-primary flex-1 text-sm" onClick={handleSave} disabled={saving} type="button">
                {saving ? "Saving..." : "Add item"}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
