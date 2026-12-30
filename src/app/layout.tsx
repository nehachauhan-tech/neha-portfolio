import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  icons: { icon: "/hero/nc.png" },
  title: "Neha Chauhan | Full Stack Developer",
  description: "Neha Chauhan, a full stack web developer based in Mumbai, India.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
