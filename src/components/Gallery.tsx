"use client";

import { useState } from "react";
import Image from "next/image";
import { Lightbox } from "@/components/Lightbox";
import type { PropertyImage } from "@/types/property";

// How many supporting photos to show alongside the feature image before
// collapsing the rest into a "+N Photos" overlay.
const MAX_SUPPORTING = 3;

export function Gallery({
  images,
  propertyName,
}: {
  images: PropertyImage[];
  propertyName: string;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const sorted = [...images]
    .filter((img) => !!img.image_url)
    .sort((a, b) => a.sort_order - b.sort_order);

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

        {/* Desktop / tablet: feature image (~62%) + a vertical stack of
            supporting images (~38%). The stack uses flex, not a grid, so
            it always divides evenly across the available height whether
            there's 1 supporting photo or 3 — no empty cells, ever. */}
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

        {/* Mobile: feature image full-width, supporting photos in an even
            flex row beneath it — same "always divides evenly" logic, sized
            by aspect ratio instead of a fixed container height. */}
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
