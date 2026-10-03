"use client";

import Link from "next/link";
import { useState } from "react";

const links = [
  { href: "/#home", label: "Home" },
  { href: "/#properties", label: "Properties" },
  { href: "/#about", label: "About" },
  { href: "/#features", label: "Features" },
  { href: "/#gallery", label: "Gallery" },
  { href: "/#location", label: "Location" },
  { href: "/#contact", label: "Contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-cream/95 backdrop-blur border-b border-line">
      <div className="max-w-content mx-auto flex items-center justify-between px-6 md:px-10 py-4">
        <Link href="/" className="flex items-center gap-2">
          <span className="font-display text-xl leading-none">Addis Bet</span>
          <span className="block text-[10px] tracking-[0.2em] text-navy-light font-sans self-end pb-0.5">
            PROPERTIES
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-8 text-sm">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-navy hover:text-gold transition-colors"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Link href="/#contact" className="btn-primary">
            Get In Touch
          </Link>
        </div>

        <button
          className="lg:hidden text-navy"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            {open ? (
              <path
                d="M6 6l12 12M18 6L6 18"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            ) : (
              <path
                d="M3 6h18M3 12h18M3 18h18"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <nav className="lg:hidden border-t border-line bg-cream px-6 py-4 flex flex-col gap-4">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="text-navy text-sm"
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/#contact"
            className="btn-primary w-full"
            onClick={() => setOpen(false)}
          >
            Get In Touch
          </Link>
        </nav>
      )}
    </header>
  );
}