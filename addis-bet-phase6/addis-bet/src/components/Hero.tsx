import Image from "next/image";
import type { PropertyWithRelations } from "@/types/property";

export function Hero({ property }: { property: PropertyWithRelations | null }) {
  const heroImage = property?.hero_image_url;

  return (
    <section id="home" className="max-w-content mx-auto px-6 md:px-10 pt-10 md:pt-16 pb-16">
      <div className="grid md:grid-cols-2 gap-10 items-center">
        <div className="animate-fade-in-up">
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl leading-tight mb-4">
            Premium Living <br className="hidden md:block" />
            in the Heart of{" "}
            <span className="text-gold">Addis Ababa</span>
          </h1>
          <p className="text-navy-light text-base md:text-lg max-w-md mb-8">
            {property?.description
              ? property.description.slice(0, 140)
              : "Discover a curated portfolio of Addis Ababa's finest homes — designed for comfort, elegance, and timeless living."}
          </p>

          <div className="flex flex-wrap gap-4 mb-10">
            {property ? (
              <a href={`/properties/${property.slug}`} className="btn-primary">
                Explore Property
              </a>
            ) : (
              <a href="/#properties" className="btn-primary">
                Explore Properties
              </a>
            )}
            <a href="/#contact" className="btn-secondary">
              Contact Agent
            </a>
          </div>

          <div className="flex flex-wrap gap-8 text-sm">
            <div>
              <p className="font-medium">Trusted</p>
              <p className="text-navy-light text-xs">Property Partner</p>
            </div>
            <div>
              <p className="font-medium">Happy Owners</p>
              <p className="text-navy-light text-xs">&amp; Clients</p>
            </div>
            <div>
              <p className="font-medium">24/7 Support</p>
              <p className="text-navy-light text-xs">&amp; Maintenance</p>
            </div>
          </div>
        </div>

        <div className="relative h-72 md:h-[28rem] rounded-card overflow-hidden shadow-soft-lg">
          {heroImage ? (
            <Image
              src={heroImage}
              alt={property?.name ?? "Featured property"}
              fill
              className="object-cover"
              sizes="(min-width: 768px) 50vw, 100vw"
              priority
            />
          ) : (
            <div className="w-full h-full bg-beige flex items-center justify-center text-navy-light text-sm">
              Property photo coming soon
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
