// Matches the Supabase/Postgres schema in supabase/migrations/0001_init.sql.
// Supabase's JS client returns rows as-is, so these mirror the DB columns
// (snake_case) rather than being remapped to camelCase.

export type PropertyStatus = "for-sale" | "for-rent" | "sold" | "pending";

export interface Property {
  id: string;
  slug: string;
  name: string;
  description: string;

  price: number;
  currency: string; // e.g. "ETB"

  property_type: string;
  status: PropertyStatus;

  bedrooms: number;
  bathrooms: number;
  land_size: number | null;
  building_size: number | null;
  parking_spaces: number | null;
  year_built: number | null;

  location: string;
  neighborhood_description: string | null;
  latitude: number | null;
  longitude: number | null;

  hero_image_url: string | null;
  floor_plan_url: string | null;
  featured_image_url: string | null;
  card_image_url: string | null;

  is_featured: boolean;
  is_published: boolean;

  created_at: string;
  updated_at: string;
}

export interface PropertyImage {
  id: string;
  property_id: string;
  url: string;
  display_order: number;
  caption: string | null;
  created_at: string;
}

export interface PropertyFeature {
  id: string;
  property_id: string;
  label: string;
  icon: string;
  sort_order: number;
}

export interface SiteSettings {
  id: number;
  phone: string | null;
  email: string | null;
  whatsapp: string | null;
  facebook_url: string | null;
  twitter_url: string | null;
  linkedin_url: string | null;
  instagram_url: string | null;
  updated_at: string;
}

// Convenience shape for a property fetched with its images + features joined.
export interface PropertyWithRelations extends Property {
  property_images: PropertyImage[];
  property_features: PropertyFeature[];
}
