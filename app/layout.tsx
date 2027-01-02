import type { Metadata, Viewport } from "next";
import { Poppins, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import SiteChrome from "@/components/SiteChrome";
import { LanguageProvider } from "@/components/LanguageProvider";
import { Suspense } from "react";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800", "900"],
  variable: "--font-poppins",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "KantinKu / CanteenKu",
    template: "%s • KantinKu",
  },
  description: "Pesan makanan favoritmu — Order your favorite food, fast and warm!",
};

export const viewport: Viewport = {
  themeColor: "#FFC837",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${poppins.variable} ${geistMono.variable}`}>
      <body className="font-sans bg-background min-h-screen antialiased text-zinc-900 flex flex-col">
        <LanguageProvider>
          <Suspense fallback={<div className="h-16 border-b-2 border-orange-100 bg-background" aria-hidden="true" />}>
            <Navbar />
          </Suspense>
          <main className="mx-auto w-full max-w-7xl flex-1 px-4 md:px-6 py-6 md:py-8">
            {children}
          </main>
          <SiteChrome />
        </LanguageProvider>
      </body>
    </html>
  );
}