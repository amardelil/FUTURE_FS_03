import Image from "next/image";
import type { PropertyImage } from "@/types/property";

export function Lifestyle({
  image,
  propertyName,
}: {
  image: PropertyImage | null;
  propertyName: string;
}) {
  return (
    <section className="section section-alt">
      <div className="max-w-content mx-auto grid md:grid-cols-2 gap-10 items-center">
        <div className="relative h-72 md:h-[28rem] rounded-card overflow-hidden shadow-soft">
          {image?.image_url ? (
            <Image
              src="/images/lifestyle-1.jpg"
              alt={propertyName}
              fill
              className="object-cover"
              sizes="(min-width: 768px) 50vw, 100vw"
            />
          ) : (
            <div className="w-full h-full bg-beige" />
          )}
        </div>

        <div>
          <p className="eyebrow mb-2">The Experience</p>
          <h2 className="font-display text-3xl md:text-4xl italic mb-6">
            Come home to quiet, light-filled rooms
          </h2>
          <p className="text-navy-light max-w-md">
            Mornings begin with soft light through wide windows. Evenings
            wind down on a private balcony overlooking the city. This is
            what living well in Addis Ababa feels like — considered spaces,
            unhurried pace, room to breathe.
          </p>
        </div>
      </div>
    </section>
  );
}
