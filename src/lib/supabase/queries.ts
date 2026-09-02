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

/** The featured property for the homepage hero/featured section. */
export async function getFeaturedProperty(): Promise<PropertyWithRelations | null> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("properties")
    .select(PROPERTY_WITH_RELATIONS_SELECT)
    .eq("is_published", true)
    .eq("is_featured", true)
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (error) throw error;
  return data as unknown as PropertyWithRelations | null;
}

/** A single published property by its URL slug. */
export async function getPropertyBySlug(
  slug: string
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
export async function getSiteSettings() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("site_settings")
    .select("*")
    .eq("id", 1)
    .maybeSingle();

  if (error) throw error;
  return data;
}
