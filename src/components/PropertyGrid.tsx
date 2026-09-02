import { PropertyCard } from "@/components/PropertyCard";
import type { PropertyWithRelations } from "@/types/property";

export function PropertyGrid({
  properties,
}: {
  properties: PropertyWithRelations[];
}) {
  return (
    <section id="properties" className="section section-alt">
      <div className="max-w-content mx-auto">
        <p className="eyebrow mb-2 text-center">Our Listings</p>
        <h2 className="text-3xl md:text-4xl font-medium text-center mb-2">
          Properties
        </h2>
        <p className="text-navy-light text-center max-w-xl mx-auto mb-12">
          A curated selection of homes across Addis Ababa, each vetted for
          quality, location, and lasting value.
        </p>

        {properties.length === 0 ? (
          <p className="text-center text-navy-light">
            New listings are on the way — check back soon.
          </p>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {properties.map((p) => (
              <PropertyCard key={p.id} property={p} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
