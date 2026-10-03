import { createClient } from "@/lib/supabase/server";
import type { PropertyWithRelations } from "@/types/property";

const PROPERTY_WITH_RELATIONS_SELECT =
  "*, property_images(*), property_features(*)";

/** All published properties, newest first. Used by the Properties grid. */
export async function getPublishedProperties(): Promise<
  PropertyWithRelations[]
> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("properties")
    .select(PROPERTY_WITH_RELATIONS_SELECT)
    .eq("is_published", true)
    .order("created_at", { ascending: false });

  if (error) throw error;
  return (data ?? []) as unknown as PropertyWithRelations[];
}

/**
 * The featured property for the homepage hero/gallery/lifestyle sections.
 *
 * Multiple properties can be marked "Featured" at once. Picking purely by
 * newest `created_at` risks landing on a featured property that has no
 * images yet (e.g. one you just marked featured but haven't uploaded
 * photos to), which makes the gallery/lifestyle sections render blank.
 * So: fetch all featured+published candidates, and prefer the first one
 * that actually has at least one image; fall back to the newest if none
 * of them do.
 */
export async function getFeaturedProperty(): Promise<PropertyWithRelations | null> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("properties")
    .select(PROPERTY_WITH_RELATIONS_SELECT)
    .eq("is_published", true)
    .eq("is_featured", true)
    .order("created_at", { ascending: false });

  if (error) throw error;

  const candidates = (data ?? []) as unknown as PropertyWithRelations[];
  if (candidates.length === 0) return null;

  const withImages = candidates.find(
    (p) => (p.property_images?.length ?? 0) > 0,
  );

  return withImages ?? candidates[0];
}

/** A single published property by its URL slug. */
export async function getPropertyBySlug(
  slug: string,
): Promise<PropertyWithRelations | null> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("properties")
    .select(PROPERTY_WITH_RELATIONS_SELECT)
    .eq("slug", slug)
    .eq("is_published", true)
    .maybeSingle();

  if (error) throw error;
  return data as unknown as PropertyWithRelations | null;
}

/** Site-wide contact/social settings (single row). */
/** Site-wide contact/social settings (single row). */
export async function getSiteSettings() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("site_settings")
    .select("*")
    .eq("id", 1)
    .maybeSingle();

  if (error) throw error;
  if (!data) return null;

  // The table stores settings as key/value JSONB. Flatten `value`
  // so consumers can read settings.phone / settings.email directly.
  return {
    id: data.id,
    ...(data.value ?? {}),
    updated_at: data.updated_at,
  };
}
