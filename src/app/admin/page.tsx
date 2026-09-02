import Link from "next/link";
import { getAllPropertiesForAdmin } from "@/lib/supabase/admin-queries";

export default async function AdminDashboardPage() {
  const properties = await getAllPropertiesForAdmin();

  const published = properties.filter((p) => p.is_published).length;
  const drafts = properties.length - published;
  const featured = properties.filter((p) => p.is_featured).length;

  const stats = [
    { label: "Total properties", value: properties.length },
    { label: "Published", value: published },
    { label: "Drafts", value: drafts },
    { label: "Featured", value: featured },
  ];

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-medium">Dashboard</h1>
        <Link href="/admin/properties/new" className="btn-primary">
          Add property
        </Link>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        {stats.map((s) => (
          <div
            key={s.label}
            className="bg-cream border border-line rounded-card p-5"
          >
            <p className="text-xs text-navy-light mb-1">{s.label}</p>
            <p className="text-2xl font-medium">{s.value}</p>
          </div>
        ))}
      </div>

      <Link
        href="/admin/properties"
        className="text-sm text-gold hover:text-gold-dark transition-colors"
      >
        Manage all properties →
      </Link>
    </div>
  );
}

