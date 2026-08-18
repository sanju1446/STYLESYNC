"use client";

import { useState } from "react";
import { Trash2 } from "lucide-react";

export default function WardrobeCard({ item, onDelete }) {
  const [deleting, setDeleting] = useState(false);

  async function handleDelete() {
    setDeleting(true);
    try {
      await onDelete(item._id);
    } catch {
      setDeleting(false);
    }
  }

  return (
    <div className="surface group relative overflow-hidden animate-fadeUp">
      <div className="aspect-square overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={item.image} alt={item.label} className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" />
      </div>
      <div className="p-3">
        <p className="truncate text-sm font-medium">{item.label}</p>
        <p className="text-xs capitalize text-ink-600 dark:text-ivory-100/50">{item.category}</p>
      </div>
      <button
        onClick={handleDelete}
        disabled={deleting}
        aria-label="Delete item"
        className="absolute right-2 top-2 grid h-8 w-8 place-items-center rounded-full bg-charcoal-950/70 text-ivory-100 opacity-0 transition-opacity group-hover:opacity-100 hover:bg-red-600/80"
      >
        <Trash2 size={14} />
      </button>
    </div>
  );
}
