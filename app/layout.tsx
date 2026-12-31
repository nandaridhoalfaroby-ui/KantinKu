import type { Metadata } from "next";
import { Poppins } from "next/font/google";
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

export const metadata: Metadata = {
  title: "KantinKu / CanteenKu",
  description: "Pesan makanan favoritmu — Order your favorite food, fast and warm!",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={poppins.variable}>
      <body className="font-[var(--font-poppins)] bg-[#FFFBEB] min-h-screen antialiased text-zinc-900 flex flex-col">
        <LanguageProvider>
          <Suspense fallback={<div className="h-16 border-b-2 border-orange-100 bg-[#FFFBEB]" />}>
            <Navbar />
          </Suspense>
          <main className="mx-auto w-full max-w-7xl px-4 md:px-6 py-6 md:py-8">
            {children}
          </main>
          <SiteChrome />
        </LanguageProvider>
      </body>
    </html>
  );
}