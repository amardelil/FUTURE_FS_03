export function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[90vh] flex items-center overflow-hidden"
    >
      {/* Video Background */}
      <video
        autoPlay
        muted
        loop
        playsInline
        poster="/images/hero-background.jpg"
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src="/videos/hero-background.mp4" type="video/mp4" />
      </video>

      {/* Dark Overlay for text readability */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/30" />

      {/* Content */}
      <div className="relative z-10 max-w-content mx-auto px-6 md:px-10 py-24">
        <div className="max-w-2xl">
          <div className="inline-block bg-gold text-white text-xs font-medium px-3 py-1 rounded-btn mb-4">
            Premium Real Estate
          </div>
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl leading-tight mb-4 text-white">
            Premium Living <br />
            in the Heart of <span className="text-gold">Addis Ababa</span>
          </h1>
          <p className="text-white/90 text-base md:text-lg max-w-md mb-8">
            Discover exceptional homes across Addis Ababa — from modern villas
            to family residences, curated for quality and lasting value.
          </p>
          <div className="flex flex-wrap gap-4">
            <a href="/#properties" className="btn-primary">Explore Properties</a>
            <a href="/#contact" className="inline-block border border-white/60 text-white font-medium px-6 py-3 rounded-btn hover:bg-white/10 transition-all">
              Contact Agent
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}