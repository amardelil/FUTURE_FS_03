import { getSiteSettings } from "@/lib/supabase/queries";
import { SettingsForm } from "@/components/admin/SettingsForm";

export default async function AdminSettingsPage() {
  const settings = await getSiteSettings();

  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-medium mb-8">Settings</h1>
      <SettingsForm settings={settings} />
    </div>
  );
}

