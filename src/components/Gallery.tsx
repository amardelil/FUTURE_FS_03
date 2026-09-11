"use client";

import { useState } from "react";
import Image from "next/image";
import Lightbox from "./Lightbox";
import type { PropertyImage } from "@/types/property";

interface GalleryProps {
  images: PropertyImage[];
  propertyName: string;
  heroImageUrl?: string | null;
}

export default function Gallery({ images, propertyName, heroImageUrl }: GalleryProps) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  // ✅ Filter out empty URLs, then sort by display_order
  const validImages = images
    .filter((img) => !!img.url)
    .sort((a, b) => (a.display_order || 0) - (b.display_order || 0));

  // ✅ Fallback message instead of empty section
  if (validImages.length === 0) {
    return (
      <section id="gallery" className="section">
        <div className="max-w-content mx-auto">
          <p className="eyebrow mb-2">Gallery</p>
          <h2 className="text-3xl md:text-4xl font-medium mb-6">
            Property Photos
          </h2>
          <div className="bg-beige rounded-card p-10 text-center text-navy-light">
            No photos available for this property yet.
          </div>
        </div>
      </section>
    );
  }

  // Build the list of URLs for the lightbox
  const heroImage = heroImageUrl || validImages[0].url;
  const allUrls = [heroImage, ...validImages.filter((img) => img.url !== heroImage).map((img) => img.url)];

  // Feature image + up to 3 supporting images
  const supporting = allUrls.slice(1, 4);
  const remaining = allUrls.length - 4; // for "+N Photos" overlay

  const openLightbox = (index: number) => {
    setCurrentIndex(index);
    setLightboxOpen(true);
  };

  return (
    <section id="gallery" className="section">
      <div className="max-w-content mx-auto">
        <p className="eyebrow mb-2">Gallery</p>
        <h2 className="text-3xl md:text-4xl font-medium mb-6">
          Property Photos
        </h2>

        {/* ==================== DESKTOP ==================== */}
        <div className="hidden md:flex gap-3 h-[560px]">
          {/* Feature image — 62% */}
          <div
            className="relative w-[62%] rounded-card overflow-hidden cursor-pointer img-zoom"
            onClick={() => openLightbox(0)}
          >
            <Image
              src={heroImage}
              alt={`${propertyName} — main photo`}
              fill
              className="object-cover"
              sizes="62vw"
              priority
            />
          </div>

          {/* Supporting column — 38% */}
          <div className="flex flex-col gap-3 w-[38%]">
            {supporting.length > 0 ? (
              supporting.map((url, idx) => {
                const isLast = idx === supporting.length - 1 && remaining > 0;
                return (
                  <div
                    key={url}
                    className="relative flex-1 rounded-card overflow-hidden cursor-pointer img-zoom"
                    onClick={() => openLightbox(idx + 1)}
                  >
                    <Image
                      src={url}
                      alt={`${propertyName} — photo ${idx + 2}`}
                      fill
                      className="object-cover"
                      sizes="38vw"
                    />
                    {isLast && (
                      <div className="absolute inset-0 bg-black/60 flex items-center justify-center text-white font-medium text-lg">
                        +{remaining + 1} Photos
                      </div>
                    )}
                  </div>
                );
              })
            ) : (
              // If only 1 image total, fill the right column with a matching color block
              <div className="flex-1 bg-beige rounded-card flex items-center justify-center text-navy-light text-sm">
                More photos coming soon
              </div>
            )}
          </div>
        </div>

        {/* ==================== MOBILE ==================== */}
        <div className="md:hidden flex flex-col gap-3">
          {/* Feature image — full width, 4:3 */}
          <div
            className="relative aspect-[4/3] rounded-card overflow-hidden cursor-pointer"
            onClick={() => openLightbox(0)}
          >
            <Image
              src={heroImage}
              alt={`${propertyName} — main photo`}
              fill
              className="object-cover"
              sizes="100vw"
              priority
            />
          </div>

          {/* Supporting row — up to 3 square tiles */}
          {supporting.length > 0 && (
            <div className="flex gap-3">
              {supporting.map((url, idx) => {
                const isLast = idx === supporting.length - 1 && remaining > 0;
                return (
                  <div
                    key={url}
                    className="relative flex-1 aspect-square rounded-card overflow-hidden cursor-pointer"
                    onClick={() => openLightbox(idx + 1)}
                  >
                    <Image
                      src={url}
                      alt={`${propertyName} — photo ${idx + 2}`}
                      fill
                      className="object-cover"
                      sizes="33vw"
                    />
                    {isLast && (
                      <div className="absolute inset-0 bg-black/60 flex items-center justify-center text-white font-medium text-sm">
                        +{remaining + 1}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* ==================== LIGHTBOX ==================== */}
      {lightboxOpen && (
        <Lightbox
          images={allUrls}
          currentIndex={currentIndex}
          onClose={() => setLightboxOpen(false)}
          onPrevious={() =>
            setCurrentIndex((i) => (i > 0 ? i - 1 : allUrls.length - 1))
          }
          onNext={() =>
            setCurrentIndex((i) => (i < allUrls.length - 1 ? i + 1 : 0))
          }
        />
      )}
    </section>
  );
}