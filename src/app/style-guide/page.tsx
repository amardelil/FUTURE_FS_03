import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

const colors = [
  {
    name: "Cream (bg)",
    className: "bg-cream border border-line",
    value: "#FFFFFF",
  },
  { name: "Warm white (bg alt)", className: "bg-warm-white", value: "#FBF9F5" },
  { name: "Beige (section bg)", className: "bg-beige", value: "#F5F1E8" },
  { name: "Navy (text)", className: "bg-navy", value: "#1C2431" },
  {
    name: "Navy light (muted text)",
    className: "bg-navy-light",
    value: "#3D4657",
  },
  { name: "Gold (accent)", className: "bg-gold", value: "#C6912F" },
  { name: "Gold light (hover)", className: "bg-gold-light", value: "#E4B75C" },
  { name: "Gold dark (pressed)", className: "bg-gold-dark", value: "#9C7124" },
  { name: "Line (border)", className: "bg-line", value: "#E7E1D3" },
];

export default function StyleGuidePage() {
  return (
    <main className="max-w-content mx-auto">
      {/* Colors */}
      <section className="section">
        <p className="eyebrow mb-2">Design system</p>
        <h1 className="text-4xl md:text-5xl font-medium mb-10">
          Addis Bet — Visual Identity
        </h1>

        <h2 className="text-2xl font-medium mb-4">Color palette</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 mb-16">
          {colors.map((c) => (
            <div
              key={c.name}
              className="rounded-card overflow-hidden border border-line"
            >
              <div className={`h-20 ${c.className}`} />
              <div className="p-3 bg-cream">
                <p className="text-sm font-medium text-navy">{c.name}</p>
                <p className="text-xs text-navy-light">{c.value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Typography */}
        <h2 className="text-2xl font-medium mb-4">Typography</h2>
        <div className="space-y-4 mb-16">
          <p className="font-display text-5xl">
            Premium Living, Fraunces Display
          </p>
          <p className="font-display text-3xl italic text-gold">
            Elegant italic accents — Addis Ababa
          </p>
          <p className="font-sans text-base text-navy-light max-w-xl">
            Inter handles body copy and UI text: property descriptions,
            navigation, form labels. Clean, legible, quietly modern — it never
            competes with the display serif above it.
          </p>
          <p className="eyebrow">Eyebrow label style</p>
        </div>

        {/* Buttons */}
        <h2 className="text-2xl font-medium mb-4">Buttons</h2>
        <div className="flex flex-wrap gap-4 mb-16">
          <Button variant="primary">Explore Property</Button>
          <Button variant="secondary">Contact Agent</Button>
        </div>

        {/* Cards */}
        <h2 className="text-2xl font-medium mb-4">Property card</h2>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 mb-16">
          <Card>
            <div className="img-zoom">
              <div className="h-48 bg-beige flex items-center justify-center text-navy-light text-sm">
                Property image
              </div>
            </div>
            <div className="p-5">
              <p className="text-xs text-gold font-medium uppercase tracking-wide mb-1">
                For Sale
              </p>
              <h3 className="text-lg font-medium mb-1">Luxury Villa in Bole</h3>
              <p className="text-sm text-navy-light mb-3">Bole, Addis Ababa</p>
              <div className="flex items-center gap-3 text-xs text-navy-light mb-3">
                <span>5 Bed</span>
                <span>4 Bath</span>
                <span>4500 Sqft</span>
              </div>
              <p className="text-gold font-medium">ETB 28,000,000</p>
            </div>
          </Card>
        </div>

        {/* Nav sample */}
        <h2 className="text-2xl font-medium mb-4">Navigation</h2>
        <nav className="flex items-center justify-between border-b border-line pb-4 mb-16">
          <span className="font-display text-xl">
            Addis Bet{" "}
            <span className="block text-[10px] tracking-[0.2em] text-navy-light font-sans">
              PROPERTIES
            </span>
          </span>
          <div className="hidden md:flex items-center gap-8 text-sm">
            <a className="text-gold" href="#">
              Home
            </a>
            <a className="text-navy hover:text-gold transition-colors" href="#">
              Properties
            </a>
            <a className="text-navy hover:text-gold transition-colors" href="#">
              About
            </a>
            <a className="text-navy hover:text-gold transition-colors" href="#">
              Contact
            </a>
          </div>
          <Button variant="primary">Get In Touch</Button>
        </nav>

        {/* Section bg alt example */}
        <h2 className="text-2xl font-medium mb-4">
          Alternating section background
        </h2>
      </section>

      <section className="section section-alt animate-fade-in-up">
        <p className="eyebrow mb-2">Example</p>
        <h2 className="text-3xl font-medium mb-2">
          Beige section on scroll-in
        </h2>
        <p className="text-navy-light max-w-xl">
          Alternating sections use the warm beige background. This block also
          demonstrates the fade-in-up animation used sparingly on scroll for
          section reveals.
        </p>
      </section>
    </main>
  );
}
