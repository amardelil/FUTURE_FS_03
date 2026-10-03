export function LocationMap({
  location,
  neighborhoodDescription,
  latitude,
  longitude,
}: {
  location: string;
  neighborhoodDescription: string | null;
  latitude: number | null;
  longitude: number | null;
}) {
  // No Google Maps API key required — the public embed endpoint accepts
  // a plain query string (coordinates if we have them, else the address).
  const query =
    latitude != null && longitude != null
      ? `${latitude},${longitude}`
      : encodeURIComponent(`${location}, Addis Ababa, Ethiopia`);
  const src = `https://www.google.com/maps?q=${query}&output=embed`;

  return (
    <section id="location" className="section section-alt">
      <div className="max-w-content mx-auto">
        <p className="eyebrow mb-2 text-center">Location</p>
        <h2 className="text-3xl md:text-4xl font-medium text-center mb-10">
          Find Us
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2 h-72 md:h-96 rounded-card overflow-hidden border border-line shadow-soft">
            <iframe
              title="Property location"
              src={src}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <div>
            <p className="font-medium mb-1">{location}</p>
            <p className="text-sm text-navy-light mb-6">
              Addis Ababa, Ethiopia
            </p>

            {neighborhoodDescription && (
              <>
                <p className="text-sm font-medium mb-2">Neighborhood</p>
                <p className="text-sm text-navy-light mb-6">
                  {neighborhoodDescription}
                </p>
              </>
            )}

            <p className="text-sm font-medium mb-2">Getting there</p>
            <p className="text-sm text-navy-light">
              Easily reachable by taxi, ride-hailing apps, and major bus routes
              serving central Addis Ababa.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
