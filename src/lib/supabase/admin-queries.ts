import { createClient } from "@/lib/supabase/server";
import type { PropertyWithRelations } from "@/types/property";

const PROPERTY_WITH_RELATIONS_SELECT =
  "*, property_images(*), property_features(*)";

/** All properties (published + drafts), for the admin list. */
export async function getAllPropertiesForAdmin(): Promise<
  PropertyWithRelations[]
> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("properties")
    .select(PROPERTY_WITH_RELATIONS_SELECT)
    .order("created_at", { ascending: false });

  if (error) throw error;
  return (data ?? []) as unknown as PropertyWithRelations[];
}

/** A single property by id, published or not — for the edit page. */
export async function getPropertyByIdForAdmin(
  id: string,
): Promise<PropertyWithRelations | null> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("properties")
    .select(PROPERTY_WITH_RELATIONS_SELECT)
    .eq("id", id)
    .maybeSingle();

  if (error) throw error;
  return data as unknown as PropertyWithRelations | null;
}
