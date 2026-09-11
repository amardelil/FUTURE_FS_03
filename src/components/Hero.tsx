import Image from "next/image";

export function Hero() {
  return (
    <section
      id="home"
      className="max-w-content mx-auto px-6 md:px-10 pt-10 md:pt-16 pb-16"
    >
      {/* Option D: text = 40%, image = 60%; image is taller */}
      <div className="grid md:grid-cols-[2fr_3fr] gap-10 items-center">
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

        {/* Right: Bigger hero image */}
        <div className="relative h-80 md:h-[32rem] lg:h-[36rem] rounded-card overflow-hidden shadow-soft-lg">
          <Image
            src="/images/hero-background.jpg"
            alt="Addis Ababa luxury real estate"
            fill
            className="object-cover"
            sizes="(min-width: 1024px) 60vw, (min-width: 768px) 55vw, 100vw"
            priority
          />
        </div>
      </div>
    </section>
  );
}