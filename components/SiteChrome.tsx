"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLang } from "@/components/LanguageProvider";

const ROUTE_VALID = ["/", "/menu", "/favorit", "/keranjang", "/riwayat"];
const ROUTE_TANPA_BANNER = ["/keranjang", "/riwayat"];

function readCartCount(): number {
  try {
    const raw: unknown = JSON.parse(localStorage.getItem("keranjang") || "[]");
    if (!Array.isArray(raw)) return 0;
    return raw.reduce((sum, row) => {
      const jumlah = (row as { jumlah?: unknown })?.jumlah;
      return sum + (typeof jumlah === "number" && Number.isFinite(jumlah) && jumlah > 0 ? Math.floor(jumlah) : 0);
    }, 0);
  } catch {
    return 0;
  }
}

export default function SiteChrome() {
  const { t } = useLang();
  const pathname = usePathname() ?? "/";
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    const sync = () => setCartCount(readCartCount());
    sync();
    window.addEventListener("keranjang-berubah", sync);
    window.addEventListener("storage", sync);
    window.addEventListener("focus", sync);
    return () => {
      window.removeEventListener("keranjang-berubah", sync);
      window.removeEventListener("storage", sync);
      window.removeEventListener("focus", sync);
    };
  }, []);

  const routeDikenal =
    ROUTE_VALID.includes(pathname) || pathname.startsWith("/menu/");
  const tampilkanBanner =
    routeDikenal && !ROUTE_TANPA_BANNER.includes(pathname) && cartCount > 0;

  return (
    <>
      {tampilkanBanner && (
        <div className="mx-auto w-full max-w-7xl px-4 md:px-6 mt-10 pb-2">
          <div className="relative overflow-hidden rounded-3xl bg-zinc-900 p-6 md:p-7 flex flex-wrap items-center justify-between gap-4 shadow-xl">
            <div className="absolute -right-8 -top-10 h-32 w-32 rounded-full bg-[#FFC837]/20" />
            <div className="relative">
              <h2 className="text-lg md:text-xl font-extrabold text-white leading-tight">{t.ctaHead}</h2>
              <p className="mt-1 text-sm font-medium text-white/60">{t.ctaSub}</p>
            </div>
            <Link href="/keranjang" className="relative inline-flex items-center gap-2 rounded-full bg-[#FFC837] px-6 py-3 text-sm font-extrabold text-zinc-900 transition duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-[#FFD95E] hover:-translate-y-0.5 active:scale-[0.98]">
              {t.viewCart}
              <span className="grid h-5 min-w-5 place-items-center rounded-full bg-zinc-900 px-1 text- font-extrabold text-[#FFC837] tabular-nums">{cartCount}</span>
            </Link>
          </div>
        </div>
      )}

      <footer className="mt-6 border-t-2 border-orange-100 bg-[#FFFEF7]">
        <div className="mx-auto max-w-7xl px-4 md:px-6 py-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5">
            <div className="flex items-center gap-2.5">
              <span className="grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-br from-[#FFC837] to-orange-400 border-2 border-amber-200 text-xl shadow-md">🍽</span>
              <div className="leading-none">
                <p className="text-lg font-extrabold text-zinc-900">{t.brand}</p>
                <p className="mt-0.5 text- font-bold tracking-[0.18em] text-amber-600">{t.tagline}</p>
              </div>
            </div>
            <nav className="flex flex-wrap gap-2">
              {[
                { href: "/", label: t.home },
                { href: "/menu", label: t.menu },
                { href: "/favorit", label: t.favorites },
                { href: "/keranjang", label: t.cart },
                { href: "/riwayat", label: t.orders },
              ].map((m) => (
                <Link key={m.href} href={m.href} className="rounded-full bg-[#FFFBEB] border-2 border-orange-100 px-3.5 py-2 text-xs font-extrabold text-zinc-700 transition-colors hover:bg-[#FFC837] hover:text-zinc-900">
                  {m.label}
                </Link>
              ))}
            </nav>
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-orange-100 pt-4">
            <p className="text-xs font-bold text-zinc-500">{t.footer}</p>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FEF3C7] border border-amber-200 px-3 py-1 text-xs font-extrabold text-amber-700">{t.openHours}</span>
          </div>
        </div>
      </footer>
    </>
  );
}