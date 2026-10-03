"use client";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center px-6 bg-cream">
      <p className="eyebrow mb-3">Something went wrong</p>
      <h1 className="font-display text-3xl md:text-4xl mb-4">
        We hit a snag loading this page
      </h1>
      <p className="text-navy-light max-w-sm mb-8">
        Please try again — if it keeps happening, it&apos;s worth checking the
        Supabase connection.
      </p>
      <button onClick={() => reset()} className="btn-primary">
        Try again
      </button>
    </div>
  );
}
