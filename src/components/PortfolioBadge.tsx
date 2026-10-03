"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import AboutDeveloper from "./DeveloperAbout";

/**
 * PortfolioBadge
 * ---------------------------------------------------------------------------
 * A floating pill (bottom-right) that opens a dialog with the developer info
 * (<AboutDeveloper />). The info is hidden until the badge is clicked.
 *
 * - Uses the native <dialog> element: Esc closes it, focus is trapped inside
 *   while open, and screen readers announce it as a dialog.
 * - Clicking the dark backdrop or the close button also closes it.
 * - Hidden below 640px and not rendered on /admin routes.
 *
 * Tokens: gold #c9a84c, navy #1a1f36, navy-light #2d3350,
 *         cream #faf8f5, border-line #e8e2db
 */
export default function PortfolioBadge() {
  const pathname = usePathname();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  // If the photo is missing or fails to load, fall back to the initials.
  const [photoFailed, setPhotoFailed] = useState(false);

  // Lock page scrolling while the dialog is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Hooks must run before this early return.
  if (pathname?.startsWith("/admin")) return null;

  const openDialog = () => {
    dialogRef.current?.showModal();
    setOpen(true);
  };
  const closeDialog = () => dialogRef.current?.close();

  return (
    <>
      <button
        type="button"
        onClick={openDialog}
        aria-haspopup="dialog"
        aria-label="View developer portfolio and project details"
        className={[
          "group fixed bottom-6 right-6 z-40",
          "hidden sm:flex items-center gap-2.5",
          "h-12 pl-1.5 pr-4 rounded-full cursor-pointer",
          "bg-white/80 backdrop-blur-md border border-[#c9a84c]/50",
          "shadow-[0_2px_10px_rgba(26,31,54,0.08)]",
          "transition-all duration-300 ease-out",
          "hover:-translate-y-1 hover:border-[#c9a84c]",
          "hover:shadow-[0_10px_28px_rgba(26,31,54,0.18)]",
          "focus-visible:outline-none focus-visible:ring-2",
          "focus-visible:ring-[#c9a84c] focus-visible:ring-offset-2",
          "motion-reduce:transition-none motion-reduce:hover:translate-y-0",
        ].join(" ")}
      >
        {/* Avatar: your photo (public/amar.jpg) with a gold ring; initials as fallback */}
        <span
          aria-hidden="true"
          className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#c9a84c] text-[13px] font-semibold tracking-wide text-[#1a1f36]"
        >
          {photoFailed ? (
            "AA"
          ) : (
            <Image
              src="/amar.jpg"
              alt=""
              width={72}
              height={72}
              className="h-full w-full rounded-full border-2 border-[#c9a84c] object-cover"
              onError={() => setPhotoFailed(true)}
            />
          )}
        </span>

        <span className="flex flex-col text-left leading-tight">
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
      </button>

      <dialog
        ref={dialogRef}
        aria-label="About this project and its developer"
        onClose={() => setOpen(false)}
        // Clicking the backdrop (the dialog element itself) closes it.
        onClick={(e) => {
          if (e.target === dialogRef.current) closeDialog();
        }}
        className="m-auto max-h-[88vh] w-[min(92vw,56rem)] overflow-y-auto rounded-2xl border border-white/10 bg-[#1a1f36] p-0 shadow-2xl backdrop:bg-black/60 backdrop:backdrop-blur-sm"
      >
        <div className="relative">
          <button
            type="button"
            onClick={closeDialog}
            aria-label="Close"
            className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white transition-colors hover:border-[#c9a84c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a84c]"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              className="h-3.5 w-3.5"
            >
              <path d="M4 4l8 8M12 4l-8 8" />
            </svg>
          </button>

          <DeveloperAbout />
        </div>
      </dialog>
    </>
  );
}