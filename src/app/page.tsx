import {
  getPublishedProperties,
  getFeaturedProperty,
  getSiteSettings,
} from "@/lib/supabase/queries";

import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { FeaturedProperty } from "@/components/FeaturedProperty";
import { PropertyGrid } from "@/components/PropertyGrid";
import { About } from "@/components/About";
import { Features } from "@/components/Features";
import { Gallery } from "@/components/Gallery";
import { Lifestyle } from "@/components/Lifestyle";
import { FloorPlan } from "@/components/FloorPlan";
import { LocationMap } from "@/components/LocationMap";
import { PropertyDetails } from "@/components/PropertyDetails";
import { ContactForm } from "@/components/ContactForm";
import { FinalCTA } from "@/components/FinalCTA";
import { DeveloperAbout } from "@/components/DeveloperAbout";
import { Footer } from "@/components/Footer";

export default async function Home() {
  const [properties, featured, settings] = await Promise.all([
    getPublishedProperties(),
    getFeaturedProperty(),
    getSiteSettings(),
  ]);

  const spotlight = featured ?? properties[0] ?? null;

  const validImages =
    spotlight?.property_images?.filter((img) => !!img.url) ?? [];

  const lifestyleImage = validImages[1] ?? validImages[0] ?? null;

  return (
    <>
      <Navbar />
      <Hero />  {/* ✅ No property prop */}
      <FeaturedProperty property={featured} />
      <PropertyGrid properties={properties} />
      <About />

      {spotlight && <Features features={spotlight.property_features} />}

      {/* Gallery must always render, with or without Supabase data —
          it falls back to local images internally when validImages is empty. */}
      <Gallery
        images={validImages}
        propertyName={spotlight?.name ?? "Addis Bet Properties"}
      />

      {spotlight && (
        <>
          <Lifestyle image={lifestyleImage} propertyName={spotlight.name} />
          <FloorPlan
            floorPlanUrl={spotlight.floor_plan_url}
            propertyName={spotlight.name}
          />
          <LocationMap
            location={spotlight.location}
            neighborhoodDescription={spotlight.neighborhood_description}
            latitude={spotlight.latitude}
            longitude={spotlight.longitude}
          />
          <PropertyDetails property={spotlight} />
        </>
      )}
<ContactForm settings={settings} />
<DeveloperAbout />              {/* ← add this line between ContactForm and Footer */}
<Footer settings={settings} />
    </>
  );
}
