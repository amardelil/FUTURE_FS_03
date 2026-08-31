// Draft shape of a Property record. This will be refined to match the
// exact Supabase/Postgres schema in Phase 3.
export interface Property {
  id: string;
  slug: string;
  name: string;
  description: string;
  price: number;
  currency: string; // e.g. "ETB"
  location: string;
  propertyType: string;
  status: "for-sale" | "for-rent" | "sold" | "pending";
  bedrooms: number;
  bathrooms: number;
  landSize: number | null;
  buildingSize: number | null;
  parkingSpaces: number | null;
  yearBuilt: number | null;
  heroImageUrl: string | null;
  galleryImageUrls: string[];
  floorPlanUrl: string | null;
  features: string[];
  latitude: number | null;
  longitude: number | null;
  neighborhoodDescription: string | null;
  isFeatured: boolean;
  isPublished: boolean;
  createdAt: string;
  updatedAt: string;
}
