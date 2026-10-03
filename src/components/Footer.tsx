import Link from "next/link";
import type { SiteSettings } from "@/types/property";

const quickLinks = [
  { href: "/#home", label: "Home" },
  { href: "/#properties", label: "Properties" },
  { href: "/#about", label: "About" },
  { href: "/#gallery", label: "Gallery" },
  { href: "/#contact", label: "Contact" },
];

const socials: [keyof SiteSettings, string][] = [
  ["facebook_url", "Facebook"],
  ["twitter_url", "Twitter"],
  ["linkedin_url", "LinkedIn"],
  ["instagram_url", "Instagram"],
];

export function Footer({ settings }: { settings: SiteSettings | null }) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-cream border-t border-line">
      <div className="max-w-content mx-auto px-6 md:px-10 py-14 grid sm:grid-cols-2 md:grid-cols-4 gap-10">
        <div>
          <p className="font-display text-lg mb-2">Addis Bet</p>
          <p className="text-sm text-navy-light mb-4">
            Premium real estate listings across Addis Ababa — curated,
            transparent, and locally rooted.
          </p>
          {socials.some(([key]) => settings?.[key]) && (
            <div className="flex gap-3">
              {socials.map(
                ([key, label]) =>
                  settings?.[key] && (
                    <a
                      key={key}
                      href={settings[key] as string}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-navy-light hover:text-gold"
                    >
                      {label}
                    </a>
                  ),
              )}
            </div>
          )}
        </div>

        <div>
          <p className="text-sm font-medium mb-4">Quick Links</p>
          <ul className="space-y-2 text-sm text-navy-light">
            {quickLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="hover:text-gold">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-sm font-medium mb-4">Contact</p>
          <ul className="space-y-2 text-sm text-navy-light">
            {settings?.phone && (
              <li>
                <a href={`tel:${settings.phone}`} className="hover:text-gold">
                  {settings.phone}
                </a>
              </li>
            )}
            {settings?.email && (
              <li>
                <a
                  href={`mailto:${settings.email}`}
                  className="hover:text-gold"
                >
                  {settings.email}
                </a>
              </li>
            )}
            {settings?.whatsapp && (
              <li>
                <a
                  href={`https://wa.me/${settings.whatsapp.replace(/\D/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-gold"
                >
                  WhatsApp
                </a>
              </li>
            )}
            {!settings?.phone && !settings?.email && !settings?.whatsapp && (
              <li>Details coming soon</li>
            )}
          </ul>
        </div>

        <div>
          <p className="text-sm font-medium mb-4">Admin</p>
          <ul className="space-y-2 text-sm text-navy-light">
            <li>
              <Link href="/admin/login" className="hover:text-gold">
                Sign in
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-line py-5 text-center text-xs text-navy-light">
        © {year} Addis Bet Properties. All rights reserved.
      </div>
    </footer>
  );
}
