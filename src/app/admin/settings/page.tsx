import { createClient } from "@/lib/supabase/server";
import { listAdminUsers } from "./actions";
import { SettingsForm } from "@/components/admin/SettingsForm";

export default async function AdminSettingsPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const users = await listAdminUsers();

  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-medium mb-8">Settings</h1>
      <SettingsForm
        currentUserId={user?.id ?? ""}
        currentUserEmail={user?.email ?? ""}
        users={users}
      />
    </div>
  );
}
