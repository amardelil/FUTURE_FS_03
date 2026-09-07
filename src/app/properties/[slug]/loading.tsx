export default function Loading() {
  return (
    <div className="max-w-content mx-auto px-6 md:px-10 pt-16 pb-16 animate-pulse">
      <div className="grid md:grid-cols-2 gap-10 items-center">
        <div>
          <div className="h-4 bg-beige rounded-btn w-24 mb-4" />
          <div className="h-10 bg-beige rounded-btn w-3/4 mb-4" />
          <div className="h-4 bg-beige rounded-btn w-1/2 mb-6" />
          <div className="h-4 bg-beige rounded-btn w-full mb-2" />
          <div className="h-4 bg-beige rounded-btn w-2/3 mb-6" />
          <div className="h-8 bg-beige rounded-btn w-40" />
        </div>
        <div className="h-72 md:h-[26rem] bg-beige rounded-card" />
      </div>
    </div>
  );
}
