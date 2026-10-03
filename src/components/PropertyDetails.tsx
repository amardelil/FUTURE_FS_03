import { formatPrice } from "@/lib/utils";
import type { Property } from "@/types/property";

const statusLabel: Record<Property["status"], string> = {
  "for-sale": "For Sale",
  "for-rent": "For Rent",
  sold: "Sold",
  pending: "Pending",
};

export function PropertyDetails({ property }: { property: Property }) {
  const rows: [string, string][] = [
    ["Property Type", property.property_type],
    ["Status", statusLabel[property.status]],
    ["Price", formatPrice(property.price, property.currency)],
    ["Bedrooms", String(property.bedrooms)],
    ["Bathrooms", String(property.bathrooms)],
    ["Land Size", property.land_size ? `${property.land_size} sqm` : "—"],
    [
      "Building Size",
      property.building_size ? `${property.building_size} sqm` : "—",
    ],
    [
      "Parking",
      property.parking_spaces ? String(property.parking_spaces) : "—",
    ],
    ["Year Built", property.year_built ? String(property.year_built) : "—"],
    ["Location", property.location],
  ];

  return (
    <section className="section">
      <div className="max-w-content mx-auto">
        <p className="eyebrow mb-2 text-center">Specifications</p>
        <h2 className="text-3xl md:text-4xl font-medium text-center mb-10">
          Property Details
        </h2>

        <div className="max-w-2xl mx-auto grid sm:grid-cols-2 gap-x-10 gap-y-4">
          {rows.map(([label, value]) => (
            <div
              key={label}
              className="flex justify-between border-b border-line py-3 text-sm"
            >
              <span className="text-navy-light">{label}</span>
              <span className="font-medium">{value}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
