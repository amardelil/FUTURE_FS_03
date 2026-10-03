"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import type { PropertyImage } from "@/types/property";

export function ImageUploader({
  propertyId,
  heroImageUrl,
  images,
}: {
  propertyId: string;
  heroImageUrl: string | null;
  images: PropertyImage[];
}) {
  const router = useRouter();
  const supabase = createClient();
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);

  async function handleUpload(files: FileList | null) {
    if (!files || files.length === 0) return;
    setUploading(true);
    setError(null);

    try {
      let nextOrder =
        images.reduce((max, img) => Math.max(max, img.display_order), -1) + 1;

      for (const file of Array.from(files)) {
        // Sanitize filename: remove spaces and special characters
        const cleanName = file.name
          .replace(/\s+/g, "-")
          .replace(/[^a-zA-Z0-9-_.]/g, "");
        const path = `${propertyId}/${Date.now()}-${cleanName}`;

        const { error: uploadError } = await supabase.storage
          .from("property-images")
          .upload(path, file);
        if (uploadError) throw uploadError;

        const {
          data: { publicUrl },
        } = supabase.storage.from("property-images").getPublicUrl(path);

        const { error: insertError } = await supabase
          .from("property_images")
          .insert({
            property_id: propertyId,
            url: publicUrl, // ✅ CORRECT
            display_order: nextOrder, // ✅ CORRECT
          });
        if (insertError) throw insertError;
        nextOrder += 1;
      }

      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed.");
    } finally {
      setUploading(false);
    }
  }

  async function handleSetHero(url: string) {
    setError(null);
    const { error: updateError } = await supabase
      .from("properties")
      .update({ hero_image_url: url })
      .eq("id", propertyId);
    if (updateError) {
      setError(updateError.message);
      return;
    }
    router.refresh();
  }

  async function handleDelete(image: PropertyImage) {
    const confirmed = window.confirm("Remove this image?");
    if (!confirmed) return;

    setBusyId(image.id);
    setError(null);
    const { error: deleteError } = await supabase
      .from("property_images")
      .delete()
      .eq("id", image.id);
    setBusyId(null);
    if (deleteError) {
      setError(deleteError.message);
      return;
    }
    router.refresh();
  }

  async function handleMove(image: PropertyImage, direction: -1 | 1) {
    const sorted = [...images].sort(
      (a, b) => a.display_order - b.display_order,
    );
    const idx = sorted.findIndex((i) => i.id === image.id);
    const swapWith = sorted[idx + direction];
    if (!swapWith) return;

    setBusyId(image.id);
    setError(null);
    const [a, b] = [
      supabase
        .from("property_images")
        .update({ display_order: swapWith.display_order })
        .eq("id", image.id),
      supabase
        .from("property_images")
        .update({ display_order: image.display_order })
        .eq("id", swapWith.id),
    ];
    const [r1, r2] = await Promise.all([a, b]);
    setBusyId(null);
    if (r1.error || r2.error) {
      setError(r1.error?.message ?? r2.error?.message ?? "Reorder failed.");
      return;
    }
    router.refresh();
  }

  const sortedImages = [...images].sort(
    (a, b) => a.display_order - b.display_order,
  );

  return (
    <div>
      {error && (
        <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-btn px-3 py-2 mb-4">
          {error}
        </p>
      )}

      <label className="btn-secondary cursor-pointer inline-flex">
        {uploading ? "Uploading..." : "Upload images"}
        <input
          type="file"
          accept="image/*"
          multiple
          className="hidden"
          disabled={uploading}
          onChange={(e) => handleUpload(e.target.files)}
        />
      </label>

      {sortedImages.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 mt-6">
          {sortedImages.map((img, idx) => (
            <div
              key={img.id}
              className="border border-line rounded-card overflow-hidden bg-cream"
            >
              <div className="relative h-32 bg-beige">
                {img.url ? (
                  <Image
                    src={img.url}
                    alt=""
                    fill
                    className="object-cover"
                    sizes="200px"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-navy-light text-xs">
                    Broken image (no URL)
                  </div>
                )}
                {heroImageUrl === img.url && (
                  <span className="absolute top-1 left-1 bg-gold text-white text-[10px] px-2 py-0.5 rounded-btn">
                    Hero
                  </span>
                )}
              </div>
              <div className="p-2 flex flex-col gap-1">
                <button
                  disabled={busyId === img.id}
                  onClick={() => handleSetHero(img.url)}
                  className="text-xs text-gold hover:text-gold-dark text-left"
                >
                  Set as hero
                </button>
                <div className="flex items-center justify-between">
                  <div className="flex gap-1">
                    <button
                      disabled={busyId === img.id || idx === 0}
                      onClick={() => handleMove(img, -1)}
                      className="text-xs text-navy-light disabled:opacity-30"
                      aria-label="Move earlier"
                    >
                      ↑
                    </button>
                    <button
                      disabled={
                        busyId === img.id || idx === sortedImages.length - 1
                      }
                      onClick={() => handleMove(img, 1)}
                      className="text-xs text-navy-light disabled:opacity-30"
                      aria-label="Move later"
                    >
                      ↓
                    </button>
                  </div>
                  <button
                    disabled={busyId === img.id}
                    onClick={() => handleDelete(img)}
                    className="text-xs text-red-600 hover:text-red-700"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
