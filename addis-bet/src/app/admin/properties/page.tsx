import Link from "next/link";
import { getAllPropertiesForAdmin } from "@/lib/supabase/admin-queries";
import { PropertyTable } from "@/components/admin/PropertyTable";

export default async function AdminPropertiesListPage() {
  const properties = await getAllPropertiesForAdmin();

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-medium">Properties</h1>
        <Link href="/admin/properties/new" className="btn-primary">
          Add property
        </Link>
      </div>

      {properties.length === 0 ? (
        <p className="text-navy-light text-sm">
          No properties yet.{" "}
          <Link href="/admin/properties/new" className="text-gold">
            Add your first one
          </Link>
          .
        </p>
      ) : (
        <PropertyTable properties={properties} />
      )}
    </div>
  );
}

