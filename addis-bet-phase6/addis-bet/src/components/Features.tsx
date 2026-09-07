import type { PropertyFeature } from "@/types/property";

// Minimal inline icon set — avoids pulling in an icon library for a
// small, known set of amenity icons. Falls back to a generic dot.
function FeatureIcon({ name }: { name: string }) {
  const common = {
    width: 22,
    height: 22,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
  };
  switch (name) {
    case "bed":
      return (
        <svg {...common}>
          <path d="M3 18v-6a2 2 0 012-2h14a2 2 0 012 2v6M3 18v2M21 18v2M3 12V8a2 2 0 012-2h4a2 2 0 012 2v2" />
        </svg>
      );
    case "bath":
      return (
        <svg {...common}>
          <path d="M4 12h16a1 1 0 011 1v2a5 5 0 01-5 5H8a5 5 0 01-5-5v-2a1 1 0 011-1zM7 12V6a2 2 0 012-2" />
        </svg>
      );
    case "car":
      return (
        <svg {...common}>
          <path d="M3 13l1.5-4.5A2 2 0 016.4 7h11.2a2 2 0 011.9 1.5L21 13M4 13h16v4a1 1 0 01-1 1h-1a1 1 0 01-1-1v-1H7v1a1 1 0 01-1 1H5a1 1 0 01-1-1v-4z" />
        </svg>
      );
    case "shield":
      return (
        <svg {...common}>
          <path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <path d="M4 12l8-8 8 8M6 10v9a1 1 0 001 1h4v-6h2v6h4a1 1 0 001-1v-9" />
        </svg>
      );
  }
}

export function Features({ features }: { features: PropertyFeature[] }) {
  if (features.length === 0) return null;

  return (
    <section id="features" className="section section-alt">
      <div className="max-w-content mx-auto">
        <p className="eyebrow mb-2 text-center">Amenities</p>
        <h2 className="text-3xl md:text-4xl font-medium text-center mb-12">
          Features &amp; Amenities
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {features.map((f) => (
            <div
              key={f.id}
              className="bg-cream border border-line rounded-card p-6 text-center"
            >
              <div className="w-11 h-11 mx-auto mb-3 rounded-full bg-gold/10 text-gold flex items-center justify-center">
                <FeatureIcon name={f.icon} />
              </div>
              <p className="text-sm font-medium">{f.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
