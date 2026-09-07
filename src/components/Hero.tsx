import Image from "next/image";

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center">
      {/* Background Image - STATIC (not from property) */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-background.jpg"
          alt="Addis Ababa luxury real estate"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/30" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="max-w-2xl">
          <div className="inline-block bg-gold/90 text-white text-sm px-4 py-1 rounded-full mb-4">
            Premium Real Estate
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-white leading-tight">
            Premium Living in the <br /> Heart of Addis Ababa
          </h1>
          <p className="text-lg sm:text-xl text-white/90 mt-4 leading-relaxed">
            Discover exceptional homes across Addis Ababa — from modern villas
            to family residences, curated for quality and lasting value.
          </p>
          <div className="flex flex-wrap gap-4 mt-6">
            <a href="/#properties" className="btn-primary">
              Explore Properties
            </a>
            <a href="/#contact" className="btn-secondary">
              Contact Agent
            </a>
          </div>

          <div className="flex flex-wrap gap-6 mt-8 pt-6 border-t border-white/20">
            <div className="flex items-center gap-2 text-white/80">
              <span className="text-gold">★</span>
              <span>Happy Owners & Clients</span>
            </div>
            <div className="flex items-center gap-2 text-white/80">
              <span className="text-gold">✦</span>
              <span>24/7 Support & Maintenance</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}