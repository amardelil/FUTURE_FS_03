import { notFound } from "next/navigation";
import Image from "next/image";
import { getPropertyBySlug, getSiteSettings } from "@/lib/supabase/queries";
import { formatPrice } from "@/lib/utils";

import { Navbar } from "@/components/Navbar";
import { Gallery } from "@/components/Gallery";
import { Features } from "@/components/Features";
import { FloorPlan } from "@/components/FloorPlan";
import { LocationMap } from "@/components/LocationMap";
import { PropertyDetails } from "@/components/PropertyDetails";
import { ContactForm } from "@/components/ContactForm";
import { FinalCTA } from "@/components/FinalCTA";
import { Footer } from "@/components/Footer";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const property = await getPropertyBySlug(slug);
  if (!property) return { title: "Property not found — Addis Bet Properties" };
  return {
    title: `${property.name} — Addis Bet Properties`,
    description: property.description.slice(0, 155),
  };
}

export default async function PropertyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [property, settings] = await Promise.all([
    getPropertyBySlug(slug),
    getSiteSettings(),
  ]);

  if (!property) notFound();

  return (
    <>
      <Navbar />

      {/* Header */}
      <section className="max-w-content mx-auto px-6 md:px-10 pt-10 pb-12">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <p className="eyebrow mb-2">{property.property_type}</p>
            <h1 className="font-display text-3xl md:text-5xl mb-3">
              {property.name}
            </h1>
            <p className="text-navy-light mb-4">{property.location}</p>
            <p className="text-navy-light mb-6 max-w-md">
              {property.description}
            </p>
            <div className="flex flex-wrap gap-6 text-sm mb-6">
              <span>{property.bedrooms} Bed</span>
              <span>{property.bathrooms} Bath</span>
              {property.building_size && (
                <span>{property.building_size} sqm</span>
              )}
            </div>
            <p className="text-2xl text-gold font-medium">
              {formatPrice(property.price, property.currency)}
            </p>
          </div>

          <div className="relative h-72 md:h-[26rem] rounded-card overflow-hidden shadow-soft-lg">
            {property.hero_image_url ? (
              <Image
                src={property.hero_image_url}
                alt={property.name}
                fill
                className="object-cover"
                sizes="(min-width: 768px) 50vw, 100vw"
                priority
              />
            ) : (
              <div className="w-full h-full bg-beige flex items-center justify-center text-navy-light text-sm">
                No photo yet
              </div>
            )}
          </div>
        </div>
      </section>

      <Gallery images={property.property_images} propertyName={property.name} />
      <PropertyDetails property={property} />
      <Features features={property.property_features} />
      <FloorPlan
        floorPlanUrl={property.floor_plan_url}
        propertyName={property.name}
      />
      <LocationMap
        location={property.location}
        neighborhoodDescription={property.neighborhood_description}
        latitude={property.latitude}
        longitude={property.longitude}
      />
      <ContactForm settings={settings} propertyName={property.name} />
      <FinalCTA />
      <Footer settings={settings} />
    </>
  );
}
