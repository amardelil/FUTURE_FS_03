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

  async function handleUpload(files: FileList | null) {
    const file = files?.[0];
    if (!file) return;
    setUploading(true);
    setError(null);

    try {
      const path = `${propertyId}/${Date.now()}-${file.name}`;
      const { error: uploadError } = await supabase.storage
        .from("floor-plans")
        .upload(path, file);
      if (uploadError) throw uploadError;

      const {
        data: { publicUrl },
      } = supabase.storage.from("floor-plans").getPublicUrl(path);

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
    setError(null);
    const { error: updateError } = await supabase
      .from("properties")
      .update({ floor_plan_url: null })
      .eq("id", propertyId);
    if (updateError) {
      setError(updateError.message);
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
          <div className="p-2">
            <button
              onClick={handleRemove}
              className="text-xs text-red-600 hover:text-red-700"
            >
              Remove floor plan
            </button>
          </div>
        </div>
      ) : (
        <p className="text-sm text-navy-light mb-3">
          No floor plan uploaded. This section stays hidden on the public page
          until one is added.
        </p>
      )}

      <label className="btn-secondary cursor-pointer inline-flex mt-3">
        {uploading
          ? "Uploading..."
          : floorPlanUrl
            ? "Replace floor plan"
            : "Upload floor plan"}
        <input
          type="file"
          accept="image/*,.pdf"
          className="hidden"
          disabled={uploading}
          onChange={(e) => handleUpload(e.target.files)}
        />
      </label>
    </div>
  );
}
