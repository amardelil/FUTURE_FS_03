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
    .filter((img) => !!img.image_url)
    .sort((a, b) => a.sort_order - b.sort_order);

  if (sorted.length === 0) return null;

  const [feature, ...rest] = sorted;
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

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          <button
            onClick={() => setOpenIndex(0)}
            className="img-zoom relative col-span-2 h-64 md:h-full md:row-span-2 rounded-card overflow-hidden"
          >
            <Image
              src={feature.image_url}
              alt={propertyName}
              fill
              className="object-cover"
              sizes="(min-width: 768px) 50vw, 100vw"
            />
          </button>

          {rest.slice(0, 4).map((img, i) => (
            <button
              key={img.id}
              onClick={() => setOpenIndex(i + 1)}
              className="img-zoom relative h-32 md:h-40 rounded-card overflow-hidden"
            >
              <Image
                src={img.image_url}
                alt={propertyName}
                fill
                className="object-cover"
                sizes="25vw"
              />
            </button>
          ))}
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
