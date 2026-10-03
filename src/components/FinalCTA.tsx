import Link from "next/link";

export function FinalCTA() {
  return (
    <section className="relative py-24 px-6 text-center bg-navy text-white">
      <div className="max-w-content mx-auto">
        <p className="eyebrow !text-gold-light mb-3">Ready When You Are</p>
        <h2 className="font-display text-3xl md:text-5xl mb-6">
          Your Next Home in Addis Ababa Is Waiting
        </h2>
        <p className="text-white/70 max-w-xl mx-auto mb-8">
          Reach out today and let&apos;s find the property that fits your life —
          not the other way around.
        </p>
        <Link href="/#contact" className="btn-primary">
  Contact Us
</Link>
      </div>
    </section>
  );
}
