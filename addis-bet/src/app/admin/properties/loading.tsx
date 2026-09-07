export default function Loading() {
  return (
    <div className="animate-pulse">
      <div className="h-8 bg-beige rounded-btn w-40 mb-8" />
      <div className="border border-line rounded-card overflow-hidden">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="h-14 border-b border-line last:border-0 bg-cream flex items-center px-4"
          >
            <div className="h-4 bg-beige rounded-btn w-1/3" />
          </div>
        ))}
      </div>
    </div>
  );
}
