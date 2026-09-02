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
    <aside className="w-56 shrink-0 border-r border-line bg-cream p-6 flex flex-col justify-between">
      <div>
        <p className="font-display text-lg mb-1">Addis Bet</p>
        <p className="text-xs text-navy-light mb-8">Admin</p>

        <nav className="flex flex-col gap-1">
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

      <div>
        <p className="text-xs text-navy-light truncate mb-2">{userEmail}</p>
        <button
          onClick={handleLogout}
          className="text-sm text-navy-light hover:text-gold transition-colors"
        >
          Log out
        </button>
      </div>
    </aside>
  );
}
