"use client";

import { useEffect, useState } from "react";
import { Plus } from "lucide-react";
import WardrobeCard from "@/components/WardrobeCard";
import UploadWardrobeModal from "@/components/UploadWardrobeModal";

const CATEGORIES = [
  { id: "tops", label: "Tops" },
  { id: "bottoms", label: "Bottoms" },
  { id: "shoes", label: "Shoes" },
  { id: "outerwear", label: "Outerwear" },
  { id: "accessories", label: "Accessories" }
];

export default function WardrobePage() {
  const [items, setItems] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalCategory, setModalCategory] = useState("tops");

  useEffect(() => {
    load();
  }, []);

  async function load() {
    setItems(null);
    const res = await fetch("/api/wardrobe");
    setItems(await res.json());
  }

  async function handleDelete(id) {
    await fetch(`/api/wardrobe/${id}`, { method: "DELETE" });
    setItems((prev) => prev.filter((i) => i._id !== id));
  }

  function handleAdded(item) {
    setItems((prev) => [item, ...(prev || [])]);
  }

  function openAddFor(categoryId) {
    setModalCategory(categoryId);
    setModalOpen(true);
  }

  const total = items?.length ?? null;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 md:px-8 md:py-10">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl">Wardrobe Room</h1>
          {total !== null && (
            <p className="text-sm text-ink-600 dark:text-ivory-100/50">{total} items total</p>
          )}
        </div>
        <button onClick={() => openAddFor("tops")} className="btn-primary text-sm">
          <Plus size={15} /> Add item
        </button>
      </div>

      <div className="flex flex-col gap-10">
        {CATEGORIES.map((cat) => (
          <CategoryRow
            key={cat.id}
            category={cat}
            items={items?.filter((i) => i.category === cat.id) || null}
            onAdd={() => openAddFor(cat.id)}
            onDelete={handleDelete}
          />
        ))}
      </div>

      <UploadWardrobeModal
        open={modalOpen}
        initialCategory={modalCategory}
        onClose={() => setModalOpen(false)}
        onAdded={handleAdded}
      />
    </div>
  );
}

function CategoryRow({ category, items, onAdd, onDelete }) {
  return (
    <section>
      <div className="mb-3 flex items-center justify-between">
        <h2 className="font-display text-lg">{category.label}</h2>
        <span className="text-xs text-ink-600 dark:text-ivory-100/40">
          {items ? `${items.length}` : "…"}
        </span>
      </div>

      <div className="flex gap-4 overflow-x-auto pb-3 -mx-1 px-1 scroll-smooth">
        {/* Add tile — always first in the row, always visible even when empty */}
        <button
          onClick={onAdd}
          className="flex h-48 w-36 shrink-0 flex-col items-center justify-center gap-2 rounded-xl2 border border-dashed border-ink-900/20 dark:border-ivory-100/20 text-ink-600 dark:text-ivory-100/50 hover:border-brass-500 hover:text-brass-600 dark:hover:text-brass-300 transition-colors"
        >
          <Plus size={20} />
          <span className="text-xs">Add {category.label.slice(0, -1) || category.label}</span>
        </button>

        {items === null &&
          [...Array(3)].map((_, i) => (
            <div key={i} className="skeleton animate-shimmer h-48 w-36 shrink-0 rounded-xl2" />
          ))}

        {items?.length === 0 && (
          <div className="flex h-48 w-56 shrink-0 items-center justify-center rounded-xl2 border border-ink-900/10 dark:border-ivory-100/10 px-4 text-center text-xs text-ink-600 dark:text-ivory-100/40">
            Nothing here yet.
          </div>
        )}

        {items?.map((item) => (
          <div key={item._id} className="w-36 shrink-0">
            <WardrobeCard item={item} onDelete={onDelete} />
          </div>
        ))}
      </div>
    </section>
  );
}
