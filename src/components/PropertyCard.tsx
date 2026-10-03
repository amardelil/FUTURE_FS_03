import Image from "next/image";
import Link from "next/link";
import { formatPrice } from "@/lib/utils";
import type { PropertyWithRelations } from "@/types/property";

export function PropertyCard({
  property,
}: {
  property: PropertyWithRelations;
}) {
  return (
    <Link href={`/properties/${property.slug}`} className="card block group">
      <div className="img-zoom relative h-56">
        {property.card_image_url ? (
          <Image
            src={property.card_image_url}
            alt={property.name}
            fill
            className="object-cover"
            sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
          />
        ) : property.hero_image_url ? (
          <Image
            src={property.hero_image_url}
            alt={property.name}
            fill
            className="object-cover"
            sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
          />
        ) : (
          <div className="w-full h-full bg-beige flex items-center justify-center text-navy-light text-sm">
            No photo yet
          </div>
        )}
        <span className="absolute top-3 left-3 bg-cream/90 text-xs font-medium px-2 py-1 rounded-btn text-navy">
          {property.status === "for-sale"
            ? "For Sale"
            : property.status === "for-rent"
              ? "For Rent"
              : property.status === "sold"
                ? "Sold"
                : "Pending"}
        </span>
      </div>
      <div className="p-5">
        <h3 className="text-lg font-medium mb-1 group-hover:text-gold transition-colors">
          {property.name}
        </h3>
        <p className="text-sm text-navy-light mb-3">{property.location}</p>
        <div className="flex items-center gap-4 text-xs text-navy-light mb-3">
          <span>{property.bedrooms} Bed</span>
          <span>{property.bathrooms} Bath</span>
          {property.building_size && <span>{property.building_size} Sqft</span>}
        </div>
        <p className="text-gold font-medium">
          {formatPrice(property.price, property.currency)}
        </p>
      </div>
    </Link>
  );
}
