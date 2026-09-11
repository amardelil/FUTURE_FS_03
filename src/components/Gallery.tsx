"use client";

import { useState } from "react";
import Image from "next/image";
import { Lightbox } from "@/components/Lightbox";
import type { PropertyImage } from "@/types/property";

export function Gallery({
  images,
  propertyName,
}: {
  images: PropertyImage[];
  propertyName: string;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const sorted = [...images]
    .filter((img) => !!img.url)
    .sort((a, b) => a.display_order - b.display_order);

  if (sorted.length === 0) return null;

  const [feature, ...rest] = sorted;
  const lightboxImages = sorted.map((img, i) => ({
    url: img.url,
    alt: `${propertyName} — photo ${i + 1}`,
  }));

  return (
    <section id="gallery" className="section">
      <div className="max-w-content mx-auto">
        <p className="eyebrow mb-2 text-center">Gallery</p>
        <h2 className="text-3xl md:text-4xl font-medium text-center mb-12">
          A Closer Look
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 md:grid-rows-2 gap-3 md:gap-4 md:h-[520px]">
          <button
            onClick={() => setOpenIndex(0)}
            className="img-zoom relative col-span-2 h-64 md:h-full md:row-span-2 rounded-card overflow-hidden"
          >
            <Image
              src={feature.url}
              alt={propertyName}
              fill
              className="object-cover"
              sizes="(min-width: 768px) 50vw, 100vw"
            />
          </button>

          {rest.slice(0, 4).map((img, i) => {
            const isLastVisible = i === 3;
            const hiddenCount = sorted.length - 5; // feature + 4 shown
            const showOverlay = isLastVisible && hiddenCount > 0;

            return (
              <button
                key={img.id}
                onClick={() => setOpenIndex(i + 1)}
                className="img-zoom relative h-32 md:h-full rounded-card overflow-hidden"
              >
                <Image
                  src={img.url}
                  alt={propertyName}
                  fill
                  className="object-cover"
                  sizes="25vw"
                />
                {showOverlay && (
                  <span className="absolute inset-0 bg-black/50 flex items-center justify-center text-white text-sm md:text-base font-medium">
                    +{hiddenCount} more
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {sorted.length > 5 && (
          <div className="text-center mt-6">
            <button
              onClick={() => setOpenIndex(4)}
              className="btn-secondary"
            >
              See all {sorted.length} photos
            </button>
          </div>
        )}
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
