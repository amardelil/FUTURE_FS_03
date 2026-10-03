export function DeveloperAbout() {
  const links = [
    {
      label: "Portfolio",
      href: "https://amardelil.github.io",
    },
    {
      label: "GitHub",
      href: "https://github.com/amardelil",
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/amardelil",
    },
  ];

  const techStack = [
    "Next.js 15",
    "React 19",
    "TypeScript",
    "Tailwind CSS",
    "Supabase",
    "PostgreSQL",
    "Vercel",
    "Git",
  ];

  // WhatsApp: use international format, no leading zero
  const whatsappNumber = "251992156362"; // +251 992 156 362
  const whatsappDisplay = "+251 992 156 362";
  const email = "amardelil.dev@gmail.com";

  return (
    <section id="about-developer" className="section bg-navy text-white">
      <div className="max-w-content mx-auto px-6 md:px-10">
        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Left — pitch */}
          <div>
            <p className="eyebrow !text-gold mb-3">About the Developer</p>
            <h2 className="font-display text-3xl md:text-4xl mb-6 leading-tight">
              A portfolio project by{" "}
              <span className="text-gold">Amar</span>
            </h2>
            <p className="text-white/80 mb-5 leading-relaxed">
              Addis Bet Properties is a full-stack real estate web
              application built to demonstrate production-quality skills in
              modern web development. It&apos;s not a real estate agency —
              it&apos;s a showcase of what&apos;s possible with Next.js,
              TypeScript, Supabase, and Tailwind CSS.
            </p>
            <p className="text-white/60 text-sm mb-8 leading-relaxed">
              The project includes a fully dynamic public website, a secure
              admin dashboard with authentication, image uploads to cloud
              storage, RLS-protected database policies, and SEO-optimized
              pages — all deployed to production.
            </p>

            <div className="flex flex-wrap gap-3">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-btn border border-white/20 text-white text-sm font-medium hover:bg-white/10 hover:border-gold transition-all"
                >
                  {link.label}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-3 w-3"
                  >
                    <path d="M4.5 11.5L11.5 4.5M5.5 4.5h6v6" />
                  </svg>
                </a>
              ))}
            </div>

            <p className="mt-8 text-xs text-gold/80 tracking-widest uppercase">
              Available for freelance work
            </p>
          </div>

          {/* Right — tech stack + contact */}
          <div className="space-y-8">
            {/* Built with */}
            <div>
              <p className="text-white/60 text-sm mb-4 uppercase tracking-wider">
                Built with
              </p>
              <div className="flex flex-wrap gap-2.5">
                {techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm text-white/90 hover:border-gold/50 hover:bg-white/10 transition-all"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Let's talk */}
            <div>
              <p className="text-white/60 text-sm mb-4 uppercase tracking-wider">
                Let&apos;s talk
              </p>
              <div className="flex flex-wrap gap-2.5">
                {/* WhatsApp */}
                <a
                  href={`https://wa.me/${whatsappNumber}?text=Hi%20Amar%2C%20I%20saw%20your%20Addis%20Bet%20Properties%20portfolio`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-green-500/10 border border-green-500/30 rounded-full text-sm text-white hover:bg-green-500/20 hover:border-green-500/60 transition-all"
                >
                  {/* WhatsApp icon */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="h-4 w-4 text-green-400"
                  >
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                  </svg>
                  WhatsApp
                </a>

                {/* Email */}
                <a
                  href={`mailto:${email}?subject=Hello%20Amar%20—%20Addis%20Bet%20Portfolio`}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/20 rounded-full text-sm text-white hover:bg-white/10 hover:border-gold/60 transition-all"
                >
                  {/* Mail icon */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4 w-4 text-gold"
                  >
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <path d="M3 7l9 6 9-6" />
                  </svg>
                  Email
                </a>
              </div>

              {/* Small text with the actual contact info */}
              <p className="text-xs text-white/40 mt-3">
                {whatsappDisplay}  ·  {email}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}