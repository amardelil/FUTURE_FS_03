/**
 * AboutDeveloper
 * ---------------------------------------------------------------------------
 * Dark navy panel shown inside the dialog that opens when the floating
 * PortfolioBadge is clicked. Rendered by PortfolioBadge, so you do NOT add it
 * to any page yourself.
 *
 * Tokens: gold #c9a84c, navy #1a1f36, navy-light #2d3350
 */

const STACK = [
  "Next.js 15",
  "React 19",
  "TypeScript",
  "Tailwind CSS",
  "Supabase",
  "PostgreSQL",
  "Vercel",
  "Git",
];

// Edit these and every link updates.
const PHONE_DISPLAY = "+251 992 156 362";
const PHONE_TEL = "+251992156362";
const WHATSAPP_URL = "https://wa.me/251992156362";
const EMAIL = "amardelil.dev@gmail.com";

const LINKS = [
  { label: "Portfolio", href: "https://amardelil.github.io" },
  { label: "GitHub", href: "https://github.com/amardelil" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/amardelil" },
];

/** Small section label, e.g. BUILT WITH */
function Label({
  children,
  gold = false,
}: {
  children: string;
  gold?: boolean;
}) {
  return (
    <p
      className={`text-xs font-semibold uppercase tracking-[0.18em] ${
        gold ? "text-[#c9a84c]" : "text-white/55"
      }`}
    >
      {children}
    </p>
  );
}

/** Inline up-right arrow, no icon library needed. */
function Arrow() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-3 w-3 shrink-0"
    >
      <path d="M4.5 11.5L11.5 4.5M5.5 4.5h6v6" />
    </svg>
  );
}

export default function DeveloperAbout() {
  return (
    <div className="bg-[#1a1f36] px-6 py-12 text-white sm:px-10">
      <div className="grid gap-12 md:grid-cols-2">
        {/* ---------------- Left: about ---------------- */}
        <div>
          <Label gold>About the developer</Label>

          <h2 className="mt-4 text-4xl font-medium text-[#c9a84c]">Amar</h2>

          <p className="mt-5 leading-relaxed text-white/90">
            Addis Bet Properties is a full-stack real estate web application
            built to demonstrate production-quality skills in modern web
            development. It&apos;s not a real estate agency — it&apos;s a
            showcase of what&apos;s possible with Next.js, TypeScript, Supabase,
            and Tailwind CSS.
          </p>

          <p className="mt-4 text-sm leading-relaxed text-white/60">
            The project includes a fully dynamic public website, a secure admin
            dashboard with authentication, image uploads to cloud storage,
            RLS-protected database policies, and SEO-optimized pages — all
            deployed to production.
          </p>

          <ul className="mt-6 flex flex-wrap gap-3">
            {LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-4 py-2 text-sm text-white transition-colors duration-200 hover:border-[#c9a84c] hover:text-[#c9a84c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a84c]"
                >
                  {link.label}
                  <Arrow />
                </a>
              </li>
            ))}
          </ul>

          <p className="mt-6 text-xs font-medium uppercase tracking-[0.14em] text-[#c9a84c]/90">
            Available for freelance work
          </p>
        </div>

        {/* ---------------- Right: stack + contact ---------------- */}
        <div>
          <Label>Built with</Label>
          <ul className="mt-4 flex flex-wrap gap-3">
            {STACK.map((item) => (
              <li
                key={item}
                className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-white/90"
              >
                {item}
              </li>
            ))}
          </ul>

          <div className="mt-8">
            <Label>Let&apos;s talk</Label>
            <div className="mt-4 flex flex-wrap gap-3">
              {/* WhatsApp */}
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-4 py-2 text-sm font-medium text-white transition-colors duration-200 hover:border-emerald-400/60 hover:bg-emerald-500/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4 text-emerald-400"
                >
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                </svg>
                WhatsApp
              </a>

              {/* Email */}
              <a
                href={`mailto:${EMAIL}`}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-2 text-sm font-medium text-white transition-colors duration-200 hover:border-[#c9a84c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a84c]"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4 text-[#c9a84c]"
                >
                  <path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" />
                  <path d="M22 6l-10 7L2 6" />
                </svg>
                Email
              </a>
            </div>

            <p className="mt-4 text-xs text-white/45">
              <a href={`tel:${PHONE_TEL}`} className="hover:text-white/80">
                {PHONE_DISPLAY}
              </a>
              {" · "}
              <a href={`mailto:${EMAIL}`} className="hover:text-white/80">
                {EMAIL}
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
