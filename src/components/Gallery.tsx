"use client";

import { useState } from "react";
import Image from "next/image";
import { Lightbox } from "@/components/Lightbox";
import type { PropertyImage } from "@/types/property";

// How many supporting photos to show alongside the feature image before
// collapsing the rest into a "+N Photos" overlay.
const MAX_SUPPORTING = 3;

// Fixed local fallback so the Gallery always has something to show,
// independent of Supabase/spotlight/featuredProperty. Used whenever no
// valid property images are passed in. Place these files at:
//   public/images/gallery/gallery-1.jpg
//   public/images/gallery/gallery-2.jpg
//   public/images/gallery/gallery-3.jpg
//   public/images/gallery/gallery-4.jpg
const FALLBACK_IMAGES = [
  { id: "fallback-1", image_url: "/images/gallery/gallery-1.jpg", sort_order: 0 },
  { id: "fallback-2", image_url: "/images/gallery/gallery-2.jpg", sort_order: 1 },
  { id: "fallback-3", image_url: "/images/gallery/gallery-3.jpg", sort_order: 2 },
  { id: "fallback-4", image_url: "/images/gallery/gallery-4.jpg", sort_order: 3 },
] as unknown as PropertyImage[];

export function Gallery({
  images,
  propertyName = "Addis Bet Properties",
}: {
  images?: PropertyImage[];
  propertyName?: string;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const sourceImages =
    images && images.filter((img) => !!img.image_url).length > 0
      ? images
      : FALLBACK_IMAGES;

  const sorted = [...sourceImages]
    .filter((img) => !!img.image_url)
    .sort((a, b) => a.sort_order - b.sort_order);

  // With the fallback array above this should never be empty, but this
  // guard stays as a last-resort safety net rather than a real exit path.
  if (sorted.length === 0) return null;

  const [feature, ...rest] = sorted;
  const supporting = rest.slice(0, MAX_SUPPORTING);
  const overflowCount = sorted.length - 1 - supporting.length;

  const lightboxImages = sorted.map((img, i) => ({
    url: img.image_url,
    alt: `${propertyName} — photo ${i + 1}`,
  }));

  return (
    <section id="gallery" className="section">
      <div className="max-w-content mx-auto">
        <p className="eyebrow mb-2 text-center">Gallery</p>
        <h2 className="text-3xl md:text-4xl font-medium text-center mb-12">
          A Closer Look
        </h2>

        <div className="hidden md:flex gap-4 h-[560px]">
          <button
            onClick={() => setOpenIndex(0)}
            className="img-zoom relative w-[62%] h-full rounded-card overflow-hidden shrink-0"
          >
            <Image
              src={feature.image_url}
              alt={propertyName}
              fill
              className="object-cover"
              sizes="62vw"
              priority
            />
          </button>

          {supporting.length > 0 && (
            <div className="flex flex-col gap-4 flex-1 h-full min-w-0">
              {supporting.map((img, i) => {
                const isLastVisible = i === supporting.length - 1;
                const showOverlay = isLastVisible && overflowCount > 0;
                return (
                  <button
                    key={img.id}
                    onClick={() => setOpenIndex(i + 1)}
                    className="img-zoom relative flex-1 min-h-0 rounded-card overflow-hidden"
                  >
                    <Image
                      src={img.image_url}
                      alt={propertyName}
                      fill
                      className="object-cover"
                      sizes="38vw"
                    />
                    {showOverlay && (
                      <div className="absolute inset-0 bg-navy/60 flex items-center justify-center">
                        <span className="text-white text-sm font-medium">
                          +{overflowCount} Photo{overflowCount > 1 ? "s" : ""}
                        </span>
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="flex md:hidden flex-col gap-3">
          <button
            onClick={() => setOpenIndex(0)}
            className="img-zoom relative w-full aspect-[4/3] rounded-card overflow-hidden"
          >
            <Image
              src={feature.image_url}
              alt={propertyName}
              fill
              className="object-cover"
              sizes="100vw"
              priority
            />
          </button>

          {supporting.length > 0 && (
            <div className="flex gap-3">
              {supporting.map((img, i) => {
                const isLastVisible = i === supporting.length - 1;
                const showOverlay = isLastVisible && overflowCount > 0;
                return (
                  <button
                    key={img.id}
                    onClick={() => setOpenIndex(i + 1)}
                    className="img-zoom relative flex-1 aspect-square rounded-card overflow-hidden"
                  >
                    <Image
                      src={img.image_url}
                      alt={propertyName}
                      fill
                      className="object-cover"
                      sizes="33vw"
                    />
                    {showOverlay && (
                      <div className="absolute inset-0 bg-navy/60 flex items-center justify-center">
                        <span className="text-white text-xs font-medium">
                          +{overflowCount}
                        </span>
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {openIndex !== null && (
        <Lightbox
          images={lightboxImages}
          index={openIndex}
          onClose={() => setOpenIndex(null)}
          onNavigate={setOpenIndex}
        />
      )}
    </section>
  );
}