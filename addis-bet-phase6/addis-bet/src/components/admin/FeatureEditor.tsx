"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import type { PropertyFeature } from "@/types/property";

export function FeatureEditor({
  propertyId,
  features,
}: {
  propertyId: string;
  features: PropertyFeature[];
}) {
  const router = useRouter();
  const supabase = createClient();
  const [label, setLabel] = useState("");
  const [icon, setIcon] = useState("home");
  const [error, setError] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [adding, setAdding] = useState(false);

  const sorted = [...features].sort((a, b) => a.sort_order - b.sort_order);

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    if (!label.trim()) {
      setError("Enter a feature label.");
      return;
    }
    setError(null);
    setAdding(true);

    const nextOrder =
      sorted.reduce((max, f) => Math.max(max, f.sort_order), -1) + 1;

    const { error: insertError } = await supabase
      .from("property_features")
      .insert({
        property_id: propertyId,
        label: label.trim(),
        icon: icon.trim() || "home",
        sort_order: nextOrder,
      });
    setAdding(false);

    if (insertError) {
      setError(insertError.message);
      return;
    }
    setLabel("");
    router.refresh();
  }

  async function handleDelete(feature: PropertyFeature) {
    setBusyId(feature.id);
    setError(null);
    const { error: deleteError } = await supabase
      .from("property_features")
      .delete()
      .eq("id", feature.id);
    setBusyId(null);
    if (deleteError) {
      setError(deleteError.message);
      return;
    }
    router.refresh();
  }

  return (
    <div>
      {error && (
        <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-btn px-3 py-2 mb-4">
          {error}
        </p>
      )}

      <form onSubmit={handleAdd} className="flex flex-wrap gap-2 mb-4">
        <input
          value={label}
          onChange={(e) => setLabel(e.target.value)}
          placeholder="e.g. Modern kitchen"
          className="border border-line rounded-btn px-3 py-2 text-sm flex-1 min-w-[180px] focus:outline-none focus:border-gold"
        />
        <input
          value={icon}
          onChange={(e) => setIcon(e.target.value)}
          placeholder="Icon (e.g. bed, bath, car)"
          className="border border-line rounded-btn px-3 py-2 text-sm w-40 focus:outline-none focus:border-gold"
        />
        <button type="submit" disabled={adding} className="btn-secondary">
          {adding ? "Adding..." : "Add feature"}
        </button>
      </form>

      {sorted.length > 0 && (
        <ul className="flex flex-wrap gap-2">
          {sorted.map((f) => (
            <li
              key={f.id}
              className="flex items-center gap-2 border border-line rounded-btn px-3 py-1.5 text-sm bg-beige"
            >
              <span>{f.label}</span>
              <button
                disabled={busyId === f.id}
                onClick={() => handleDelete(f)}
                className="text-red-600 hover:text-red-700 text-xs"
                aria-label={`Remove ${f.label}`}
              >
                ✕
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
