"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { formatPrice } from "@/lib/utils";
import type { PropertyWithRelations } from "@/types/property";

export function PropertyTable({
  properties,
}: {
  properties: PropertyWithRelations[];
}) {
  const router = useRouter();
  const supabase = createClient();
  const [busyId, setBusyId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function togglePublished(p: PropertyWithRelations) {
    setBusyId(p.id);
    setError(null);
    const { error: updateError } = await supabase
      .from("properties")
      .update({ is_published: !p.is_published })
      .eq("id", p.id);
    setBusyId(null);
    if (updateError) {
      setError(updateError.message);
      return;
    }
    router.refresh();
  }

  async function toggleFeatured(p: PropertyWithRelations) {
    setBusyId(p.id);
    setError(null);
    const { error: updateError } = await supabase
      .from("properties")
      .update({ is_featured: !p.is_featured })
      .eq("id", p.id);
    setBusyId(null);
    if (updateError) {
      setError(updateError.message);
      return;
    }
    router.refresh();
  }

  async function handleDelete(p: PropertyWithRelations) {
    const confirmed = window.confirm(
      `Delete "${p.name}"? This also removes its images and features. This can't be undone.`,
    );
    if (!confirmed) return;

    setBusyId(p.id);
    setError(null);
    const { error: deleteError } = await supabase
      .from("properties")
      .delete()
      .eq("id", p.id);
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

      <div className="overflow-x-auto bg-cream border border-line rounded-card">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-line text-left text-navy-light">
              <th className="px-4 py-3 font-medium">Name</th>
              <th className="px-4 py-3 font-medium">Price</th>
              <th className="px-4 py-3 font-medium">Published</th>
              <th className="px-4 py-3 font-medium">Featured</th>
              <th className="px-4 py-3 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {properties.map((p) => (
              <tr key={p.id} className="border-b border-line last:border-0">
                <td className="px-4 py-3">
                  <p className="font-medium">{p.name}</p>
                  <p className="text-xs text-navy-light">{p.location}</p>
                </td>
                <td className="px-4 py-3">
                  {formatPrice(p.price, p.currency)}
                </td>
                <td className="px-4 py-3">
                  <button
                    disabled={busyId === p.id}
                    onClick={() => togglePublished(p)}
                    className={`text-xs px-2 py-1 rounded-btn border ${
                      p.is_published
                        ? "bg-green-50 text-green-700 border-green-200"
                        : "bg-beige text-navy-light border-line"
                    }`}
                  >
                    {p.is_published ? "Published" : "Draft"}
                  </button>
                </td>
                <td className="px-4 py-3">
                  <button
                    disabled={busyId === p.id}
                    onClick={() => toggleFeatured(p)}
                    className={`text-xs px-2 py-1 rounded-btn border ${
                      p.is_featured
                        ? "bg-gold/10 text-gold-dark border-gold/30"
                        : "bg-beige text-navy-light border-line"
                    }`}
                  >
                    {p.is_featured ? "Featured" : "—"}
                  </button>
                </td>
                <td className="px-4 py-3 text-right space-x-3 whitespace-nowrap">
                  <Link
                    href={`/admin/properties/${p.id}`}
                    className="text-gold hover:text-gold-dark"
                  >
                    Edit
                  </Link>
                  <button
                    disabled={busyId === p.id}
                    onClick={() => handleDelete(p)}
                    className="text-red-600 hover:text-red-700"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
