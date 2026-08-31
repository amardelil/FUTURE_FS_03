import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Addis Bet Properties",
  description:
    "Premium real estate in Addis Ababa, Ethiopia.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
