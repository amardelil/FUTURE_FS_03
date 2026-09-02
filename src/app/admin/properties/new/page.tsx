import { PropertyForm } from "@/components/admin/PropertyForm";

export default function AdminNewPropertyPage() {
  return (
    <div className="max-w-3xl">
      <h1 className="text-2xl font-medium mb-8">Add property</h1>
      <PropertyForm />
    </div>
  );
}

