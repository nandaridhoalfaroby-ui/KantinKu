import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import { Suspense } from "react";
import Link from "next/link";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800", "900"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: "KantinKu",
  description: "Pesan makanan favoritmu — cepat, hangat, enak!",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={poppins.variable}>
      <body className="font-[var(--font-poppins)] bg-[#FFFBEB] min-h-screen antialiased text-zinc-900 flex flex-col">
        <Suspense fallback={<div className="h-16 border-b-2 border-orange-100 bg-[#FFFBEB]" />}>
          <Navbar />
        </Suspense>

        <main className="mx-auto w-full max-w-6xl flex-1 px-4 md:px-6 py-6 md:py-8">
          {children}
        </main>

        {/* CTA SEBELUM FOOTER */}
        <div className="mx-auto w-full max-w-6xl px-4 md:px-6 pb-2">
          <div className="relative overflow-hidden rounded- bg-zinc-900 p-6 md:p-7 flex flex-wrap items-center justify-between gap-4 shadow-xl">
            <div className="absolute -right-8 -top-10 h-32 w-32 rounded-full bg-[#FFC837]/20" />
            <div className="relative">
              <h2 className="text-lg md:text-xl font-black text-white leading-tight">Lapar? Pesan Sekarang! 🍔</h2>
              <p className="mt-1 text-sm font-medium text-white/60">Pakai kode HEMAT10, hemat 10% min. Rp 20.000</p>
            </div>
            <Link href="/menu" className="relative inline-flex items-center gap-2 rounded-full bg-[#FFC837] px-6 py-3 text-sm font-black text-zinc-900 hover:bg-[#FFD95E] hover:-translate-y-0.5 transition">
              Lihat Menu
              <span className="grid h-5 w-5 place-items-center rounded-full bg-zinc-900 text- text-[#FFC837]">→</span>
            </Link>
          </div>
        </div>

        <footer className="mt-6 border-t-2 border-orange-100 bg-[#FFFEF7]">
          <div className="mx-auto max-w-6xl px-4 md:px-6 py-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5">
              {/* Logo */}
              <div className="flex items-center gap-2.5">
                <span className="grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-br from-[#FFC837] via-amber-400 to-orange-400 border-2 border-amber-200 text-xl shadow-md">🍽️</span>
                <div className="leading-none">
                  <p className="text-lg font-black text-zinc-900">
                    Kantin<span className="bg-gradient-to-r from-amber-500 to-orange-500 bg-clip-text text-transparent">Ku</span>
                  </p>
                  <p className="mt-0.5 text- font-bold tracking-[0.18em] text-amber-600">PESAN • BAYAR • GAS!</p>
                </div>
              </div>

              {/* Link */}
              <nav className="flex flex-wrap gap-2">
                {[
                  { href: "/", label: "🏠 Beranda" },
                  { href: "/menu", label: "🍔 Menu" },
                  { href: "/keranjang", label: "🛒 Keranjang" },
                  { href: "/pesanan", label: "🧾 Pesanan" },
                ].map((m) => (
                  <Link key={m.href} href={m.href} className="rounded-full bg-[#FFFBEB] border-2 border-orange-100 px-3.5 py-2 text-xs font-black text-zinc-700 hover:bg-[#FFC837] hover:text-zinc-900 transition">
                    {m.label}
                  </Link>
                ))}
              </nav>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-orange-100 pt-4">
              <p className="text-xs font-bold text-zinc-500">🍽️ KantinKu · dibuat oleh kelas XII RPL 1</p>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FEF3C7] border border-amber-200 px-3 py-1 text- font-black text-amber-700">● Buka 07.00 - 21.00 WIB</span>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}