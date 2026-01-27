import type { Metadata } from "next";
import { Inter, Playfair_Display, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { SiteFooter } from "@/components/SiteFooter";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  fallback: ["system-ui", "arial"],
  adjustFontFallback: true,
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
  fallback: ["Georgia", "serif"],
  adjustFontFallback: true,
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  fallback: ["monospace"],
  adjustFontFallback: true,
});

export const metadata: Metadata = {
  title: {
    default: "Select Nigeria — Investment Promotion Website",
    template: "%s — Select Nigeria",
  },
  description:
    "A professional investment promotion website showcasing Nigeria’s priority sectors, policy updates, and investor resources.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} ${playfair.variable} ${geistMono.variable} antialiased`}
      >
        <div className="min-h-dvh bg-[radial-gradient(1200px_circle_at_20%_-10%,color-mix(in_oklab,var(--emerald)_14%,transparent),transparent_60%),radial-gradient(900px_circle_at_85%_0%,color-mix(in_oklab,var(--gold)_14%,transparent),transparent_55%)]">
          <Navbar />
          <main id="content">{children}</main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
