"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

const links = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/properties", label: "Properties" },
  { href: "/admin/settings", label: "Settings" },
];

export function AdminSidebar({ userEmail }: { userEmail: string }) {
  const pathname = usePathname();
  const router = useRouter();

  async function handleLogout() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <aside className="w-full md:w-56 shrink-0 border-b md:border-b-0 md:border-r border-line bg-cream p-5 md:p-6 flex flex-row md:flex-col justify-between items-center md:items-stretch">
      <div className="flex items-center gap-6 md:block">
        <div>
          <p className="font-display text-lg mb-0 md:mb-1">Addis Bet</p>
          <p className="text-xs text-navy-light mb-0 md:mb-8">Admin</p>
        </div>

        <nav className="flex flex-row md:flex-col gap-1 overflow-x-auto">
          {links.map((link) => {
            const active =
              link.href === "/admin"
                ? pathname === "/admin"
                : pathname?.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm px-3 py-2 rounded-btn transition-colors ${
                  active
                    ? "bg-gold/10 text-gold font-medium"
                    : "text-navy hover:bg-beige"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="hidden md:block">
        <p className="text-xs text-navy-light truncate mb-2">{userEmail}</p>
        <button
          onClick={handleLogout}
          className="text-sm text-navy-light hover:text-gold transition-colors"
        >
          Log out
        </button>
      </div>
      <button
        onClick={handleLogout}
        className="md:hidden text-sm text-navy-light hover:text-gold transition-colors"
      >
        Log out
      </button>
    </aside>
  );
}
