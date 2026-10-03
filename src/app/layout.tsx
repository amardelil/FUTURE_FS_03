import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import PortfolioBadge from "@/components/PortfolioBadge";
// Display serif for headings — carries the "premium" register.
const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

// Clean sans for body/UI — stays out of the way, reads at any size.
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Addis Bet Properties",
  description: "Premium real estate in Addis Ababa, Ethiopia.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
<html
  lang="en"
  className={`${inter.variable} ${fraunces.variable} scroll-smooth`}
  data-scroll-behavior="smooth"
>      <body>
        {children}
        <PortfolioBadge />
      </body>
    </html>
  );
}
