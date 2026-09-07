import type { Property } from "@/types/property";

// Temporary placeholder data used only until Phase 3 wires up Supabase.
// The public site must not depend on this long-term — see architecture
// rule in the project brief (Admin -> Supabase -> Public Website).
export const placeholderProperty: Property = {
  id: "placeholder",
  slug: "sample-property",
  name: "Sample Property",
  description: "",
  price: 0,
  currency: "ETB",
  location: "Addis Ababa, Ethiopia",
  propertyType: "Villa",
  status: "for-sale",
  bedrooms: 0,
  bathrooms: 0,
  landSize: null,
  buildingSize: null,
  parkingSpaces: null,
  yearBuilt: null,
  heroImageUrl: null,
  galleryImageUrls: [],
  floorPlanUrl: null,
  features: [],
  latitude: null,
  longitude: null,
  neighborhoodDescription: null,
  isFeatured: true,
  isPublished: false,
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
};
