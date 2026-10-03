import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center px-6 bg-cream">
      <p className="eyebrow mb-3">404</p>
      <h1 className="font-display text-3xl md:text-4xl mb-4">
        This page doesn&apos;t exist
      </h1>
      <p className="text-navy-light max-w-sm mb-8">
        The property or page you&apos;re looking for may have been moved or is
        no longer available.
      </p>
      <Link href="/" className="btn-primary">
        Back to homepage
      </Link>
    </div>
  );
}
