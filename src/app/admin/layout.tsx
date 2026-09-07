import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { createClient } from "@/lib/supabase/server";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // /admin/login renders its own minimal layout — skip the sidebar there.
  // (Middleware already redirects unauthenticated users away from every
  // other /admin route, so `user` is only null on the login page itself.)
  if (!user) {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-warm-white">
      <AdminSidebar userEmail={user.email ?? ""} />
      <main className="flex-1 p-5 md:p-10">{children}</main>
    </div>
  );
}
