import type { Metadata } from "next";
import { author, origin } from "./site";
import "./globals.css";

export const metadata: Metadata = {
  icons: { icon: "/hero/nc.png" },
  metadataBase: new URL(origin),
  authors: [{ name: author, url: origin + "/" }],
  robots: { "max-image-preview": "large" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
