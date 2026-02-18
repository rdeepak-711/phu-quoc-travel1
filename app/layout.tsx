import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageTransition } from "@/components/layout/PageTransition";

const playfair = Playfair_Display({
  variable: "--font-playfair-display",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Phu Quoc 7 Day Itinerary | The Pearl Island",
  description: "A curated 6-night 7-day travel itinerary for Phu Quoc, Vietnam. Experience VinWonders, GrandWorld, and pristine beaches.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${playfair.variable} ${inter.variable} antialiased bg-sand-cream text-emerald-deep`}
      >
        <Header />
        <PageTransition>
          <main className="min-h-screen pt-20">
            {children}
          </main>
        </PageTransition>
        <Footer />
      </body>
    </html>
  );
}
