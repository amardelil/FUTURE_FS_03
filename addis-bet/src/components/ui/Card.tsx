import type { ReactNode } from "react";

/**
 * Base card surface used across property cards, feature cards, etc.
 * Handles the shared border/shadow/hover treatment; callers supply content.
 */
export function Card({ children }: { children: ReactNode }) {
  return <div className="card">{children}</div>;
}
