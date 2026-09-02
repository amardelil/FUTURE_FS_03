"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export function FloorPlanUploader({
  propertyId,
  floorPlanUrl,
}: {
  propertyId: string;
  floorPlanUrl: string | null;
}) {
  const router = useRouter();
  const supabase = createClient();
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleUpload(file: File | null) {
    if (!file) return;
    setUploading(true);
    setError(null);

    try {
      const path = `${propertyId}/floorplan-${Date.now()}-${file.name}`;
      const { error: uploadError } = await supabase.storage
        .from("property-images")
        .upload(path, file);
      if (uploadError) throw uploadError;

      const {
        data: { publicUrl },
      } = supabase.storage.from("property-images").getPublicUrl(path);

      const { error: updateError } = await supabase
        .from("properties")
        .update({ floor_plan_url: publicUrl })
        .eq("id", propertyId);
      if (updateError) throw updateError;

      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed.");
    } finally {
      setUploading(false);
    }
  }

  async function handleRemove() {
    const confirmed = window.confirm("Remove the floor plan?");
    if (!confirmed) return;

    setUploading(true);
    setError(null);

    try {
      const { error: updateError } = await supabase
        .from("properties")
        .update({ floor_plan_url: null })
        .eq("id", propertyId);
      if (updateError) throw updateError;

      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Remove failed.");
    } finally {
      setUploading(false);
    }
  }

  return (
    <div>
      {error && (
        <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-btn px-3 py-2 mb-4">
          {error}
        </p>
      )}

      {floorPlanUrl ? (
        <div className="border border-line rounded-card overflow-hidden bg-cream max-w-sm">
          <div className="relative h-48 bg-beige">
            <Image
              src={floorPlanUrl}
              alt="Floor plan"
              fill
              className="object-contain"
              sizes="400px"
            />
          </div>
          <div className="p-3 flex justify-between items-center">
            <span className="text-sm text-navy">Floor plan uploaded</span>
            <button
              onClick={handleRemove}
              disabled={uploading}
              className="text-sm text-red-600 hover:text-red-700 disabled:opacity-30"
            >
              {uploading ? "Removing..." : "Remove"}
            </button>
          </div>
        </div>
      ) : (
        <div className="border border-dashed border-line rounded-card p-6 text-center bg-cream">
          <p className="text-sm text-navy-light mb-3">
            No floor plan uploaded. This section stays hidden on the public page until one is added.
          </p>
          <label className="btn-secondary cursor-pointer inline-flex">
            {uploading ? "Uploading..." : "Upload floor plan"}
            <input
              type="file"
              accept="image/*,application/pdf"
              className="hidden"
              disabled={uploading}
              onChange={(e) => {
                const file = e.target.files?.[0] || null;
                handleUpload(file);
                e.target.value = "";
              }}
            />
          </label>
        </div>
      )}
    </div>
  );
}