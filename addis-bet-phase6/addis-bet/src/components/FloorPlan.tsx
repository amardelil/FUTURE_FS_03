"use client";

import { useState } from "react";
import Image from "next/image";
import { Lightbox } from "@/components/Lightbox";

export function FloorPlan({
  floorPlanUrl,
  propertyName,
}: {
  floorPlanUrl: string | null;
  propertyName: string;
}) {
  const [open, setOpen] = useState(false);

  if (!floorPlanUrl) return null;

  return (
    <section className="section">
      <div className="max-w-content mx-auto">
        <p className="eyebrow mb-2 text-center">Layout</p>
        <h2 className="text-3xl md:text-4xl font-medium text-center mb-10">
          Floor Plan
        </h2>

        <button
          onClick={() => setOpen(true)}
          className="relative block mx-auto max-w-2xl w-full h-80 md:h-[28rem] rounded-card overflow-hidden border border-line bg-cream shadow-soft"
        >
          <Image
            src={floorPlanUrl}
            alt={`${propertyName} floor plan`}
            fill
            className="object-contain p-4"
            sizes="700px"
          />
        </button>
        <p className="text-center text-sm text-navy-light mt-3">
          Click to enlarge
        </p>
      </div>

      {open && (
        <Lightbox
          images={[{ url: floorPlanUrl, alt: `${propertyName} floor plan` }]}
          index={0}
          onClose={() => setOpen(false)}
          onNavigate={() => {}}
        />
      )}
    </section>
  );
}
