import { notFound } from "next/navigation";
import { getPropertyByIdForAdmin } from "@/lib/supabase/admin-queries";
import { PropertyForm } from "@/components/admin/PropertyForm";
import { ImageUploader } from "@/components/admin/ImageUploader";
import { FeatureEditor } from "@/components/admin/FeatureEditor";
import { FloorPlanUploader } from "@/components/admin/FloorPlanUploader";

export default async function AdminEditPropertyPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const property = await getPropertyByIdForAdmin(id);

  if (!property) notFound();

  return (
    <div className="max-w-3xl space-y-12">
      <div>
        <h1 className="text-2xl font-medium mb-8">Edit property</h1>
        <PropertyForm property={property} />
      </div>

      <div>
        <h2 className="text-lg font-medium mb-3">Photos</h2>
        <ImageUploader
          propertyId={property.id}
          heroImageUrl={property.hero_image_url}
          images={property.property_images}
        />
      </div>

      <div>
        <h2 className="text-lg font-medium mb-3">Floor plan</h2>
        <FloorPlanUploader
          propertyId={property.id}
          floorPlanUrl={property.floor_plan_url}
        />
      </div>

      <div>
        <h2 className="text-lg font-medium mb-3">Features</h2>
        <FeatureEditor
          propertyId={property.id}
          features={property.property_features}
        />
      </div>
    </div>
  );
}

