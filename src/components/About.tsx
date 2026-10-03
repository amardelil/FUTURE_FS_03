"use client";
import Link from "next/link";
import Image from "next/image";

export function About() {
  return (
    <section id="about" className="section">
      <div className="max-w-content mx-auto grid md:grid-cols-2 gap-10 items-center">
        {/* Image - left side */}
        <div className="relative h-72 md:h-[26rem] rounded-card overflow-hidden shadow-soft order-2 md:order-1">
          <Image
            src="/images/about-team.jpg"
            alt="Addis Bet Properties team"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>

        {/* Text - right side */}
        <div className="order-1 md:order-2">
          <p className="eyebrow mb-2">About Addis Bet</p>
          <h2 className="text-3xl md:text-4xl font-medium mb-4">
            Rooted in Addis Ababa, <br /> Built on Trust
          </h2>
          <p className="text-navy-light mb-6">
            Addis Bet Properties connects discerning buyers and renters with
            exceptional homes across Addis Ababa. From modern villas in Bole to
            family residences in quieter neighborhoods, every listing on this
            site is personally reviewed for quality, location, and long-term
            value.
          </p>
          <p className="text-navy-light mb-8">
            Our mission is simple: make finding a home in Addis Ababa feel as
            premium as the properties themselves — transparent pricing, honest
            descriptions, and a team that&apos;s reachable when it matters.
          </p>
          <Link href="/#contact" className="btn-primary">
  More About Us
</Link>
        </div>
      </div>
    </section>
  );
}
