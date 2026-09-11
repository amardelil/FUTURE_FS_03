import Image from "next/image";

export function Hero() {
  return (
    <section className="max-w-content mx-auto px-6 md:px-10 pt-8 md:pt-12 pb-16">
      {/* 50/50 equal split */}
      <div className="grid md:grid-cols-2 gap-10 items-start">
        {/* Left: Text */}
        <div className="animate-fade-in-up">
          <div className="inline-block bg-gold/10 text-gold text-xs font-medium px-3 py-1 rounded-btn mb-4">
            Premium Real Estate
          </div>
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl leading-tight mb-4">
            Premium Living <br className="hidden md:block" />
            in the Heart of{" "}
            <span className="text-gold">Addis Ababa</span>
          </h1>
          <p className="text-navy-light text-base md:text-lg max-w-md mb-8">
            Discover exceptional homes across Addis Ababa — from modern villas
            to family residences, curated for quality and lasting value.
          </p>

          <div className="flex flex-wrap gap-4 mb-10">
            <a href="/#properties" className="btn-primary">
              Explore Properties
            </a>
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

        {/* Right: Equal-size hero image */}
        <div className="relative h-80 md:h-[28rem] lg:h-[32rem] rounded-card overflow-hidden shadow-soft-lg">
          <Image
            src="/images/hero-background.jpg"
            alt="Addis Ababa luxury real estate"
            fill
            className="object-cover"
            sizes="(min-width: 768px) 50vw, 100vw"
            priority
          />
        </div>
      </div>
    </section>
  );
}