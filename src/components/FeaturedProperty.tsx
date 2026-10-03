import Image from "next/image";
import { formatPrice } from "@/lib/utils";
import type { PropertyWithRelations } from "@/types/property";

export function FeaturedProperty({
  property,
}: {
  property: PropertyWithRelations | null;
}) {
  if (!property) return null;

  return (
    <section className="section">
      <div className="max-w-content mx-auto">
        <p className="eyebrow mb-2 text-center">Featured Property</p>
        <h2 className="text-3xl md:text-4xl font-medium text-center mb-10">
          {property.name}
        </h2>

        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="relative h-72 md:h-96 rounded-card overflow-hidden shadow-soft">
            {property.featured_image_url ? (
              <Image
                src={property.featured_image_url}
                alt={property.name}
                fill
                className="object-cover"
                sizes="(min-width: 768px) 50vw, 100vw"
              />
            ) : property.hero_image_url ? (
              <Image
                src={property.hero_image_url}
                alt={property.name}
                fill
                className="object-cover"
                sizes="(min-width: 768px) 50vw, 100vw"
              />
            ) : (
              <div className="w-full h-full bg-beige flex items-center justify-center text-navy-light text-sm">
                No photo yet
              </div>
            )}
          </div>

          <div>
            <p className="text-navy-light mb-6">{property.location}</p>
            <p className="text-navy-light mb-6">{property.description}</p>

            <div className="flex flex-wrap gap-6 text-sm mb-8">
              <span>{property.bedrooms} Bedrooms</span>
              <span>{property.bathrooms} Bathrooms</span>
              {property.building_size && (
                <span>{property.building_size} sqm</span>
              )}
            </div>

            <p className="text-2xl text-gold font-medium mb-6">
              {formatPrice(property.price, property.currency)}
            </p>

            <a href={`/properties/${property.slug}`} className="btn-primary">
              View Property
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
