"use client";

import { usePathname } from "next/navigation";

export default function PortfolioBadge() {
  const pathname = usePathname();

  if (pathname?.startsWith("/admin")) return null;

  return (
    <a
      href="#about-developer"
      aria-label="View developer portfolio and project details"
      className={[
        "fixed bottom-6 right-6 z-40",
        "hidden sm:flex items-center gap-2.5",
        "h-12 pl-1.5 pr-4 rounded-full",
        "bg-white/80 backdrop-blur-md border border-[#c9a84c]/50",
        "shadow-[0_2px_10px_rgba(26,31,54,0.08)]",
        "transition-all duration-300 ease-out",
        "hover:-translate-y-1 hover:border-[#c9a84c]",
        "hover:shadow-[0_10px_28px_rgba(26,31,54,0.18)]",
        "focus-visible:outline-none focus-visible:ring-2",
        "focus-visible:ring-[#c9a84c] focus-visible:ring-offset-2",
        "motion-reduce:transition-none motion-reduce:hover:translate-y-0",
        "group",
      ].join(" ")}
    >
      <span
        aria-hidden="true"
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#c9a84c] text-[13px] font-semibold tracking-wide text-[#1a1f36]"
      >
        AA
      </span>

      <span className="flex flex-col leading-tight text-left">
        <span className="text-[11px] text-gray-500">Portfolio project</span>
        <span className="text-[13px] font-semibold text-[#1a1f36]">
          by Amar
        </span>
      </span>

      <svg
        aria-hidden="true"
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="ml-0.5 h-3.5 w-3.5 text-[#2d3350] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
      >
        <path d="M4.5 11.5L11.5 4.5M5.5 4.5h6v6" />
      </svg>
    </a>
  );
}