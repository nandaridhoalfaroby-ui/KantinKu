"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLang } from "@/components/LanguageProvider";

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

export default function Navbar() {
  const pathname = usePathname() ?? "/";
  const { lang, setLang, currency, setCurrency, t } = useLang();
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

  const links = [
    { href: "/", teks: t.home },
    { href: "/menu", teks: t.menu },
    { href: "/favorit", teks: t.favorites },
    { href: "/keranjang", teks: t.cart },
    { href: "/riwayat", teks: t.orders },
  ];

  const isActive = (href: string) =>
    pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));

  return (
    <header className="sticky top-0 z-50 border-b-2 border-amber-100 bg-[#FFFBEB]/95 backdrop-blur-md shadow-[0_4px_20px_rgba(255,200,55,0.15)]">
      <div className="h-1 bg-gradient-to-r from-[#FFC837] to-orange-400" />
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 md:px-6 py-3">
        <Link href="/" className="flex items-center gap-2.5 shrink-0 group">
          <span className="grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-br from-[#FFC837] to-orange-400 border-2 border-amber-200 text-xl shadow-md transition duration-300 group-hover:rotate-6 group-hover:scale-105">🍽</span>
          <span className="leading-none">
            <span className="block text-lg font-extrabold tracking-tight text-zinc-900">{t.brand}</span>
            <span className="mt-0.5 block text- font-extrabold tracking-[0.18em] text-amber-600">{t.tagline}</span>
          </span>
        </Link>

        <div className="hidden lg:flex items-center gap-1 rounded-full bg-[#FFFEF7] border-2 border-orange-100 p-1.5 shadow-sm">
          {links.map((m) => {
            const aktif = isActive(m.href);
            return (
              <Link
                key={m.href}
                href={m.href}
                aria-current={aktif ? "page" : undefined}
                className={`rounded-full px-3.5 py-2 text-xs font-extrabold whitespace-nowrap transition duration-300 ${aktif ? "bg-[#FFC837] border border-amber-300 text-zinc-900 shadow-md" : "text-zinc-500 hover:bg-[#FFFBEB] hover:text-zinc-900"}`}
              >
                {m.teks}
                {m.href === "/keranjang" && cartCount > 0 && (
                  <span className="ml-1.5 inline-grid h-5 min-w-5 place-items-center rounded-full bg-zinc-900 px-1 text- font-extrabold text-[#FFC837] tabular-nums">{cartCount}</span>
                )}
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <div className="flex rounded-full bg-[#FFFEF7] border-2 border-orange-100 p-1">
            {(["id", "en"] as const).map((l) => (
              <button key={l} onClick={() => setLang(l)} aria-pressed={lang === l} className={`rounded-full px-3 py-1.5 text-xs font-extrabold uppercase transition ${lang === l ? "bg-zinc-900 text-[#FFC837] shadow-md" : "text-zinc-500 hover:text-zinc-900"}`}>
                {l}
              </button>
            ))}
          </div>
          <div className="hidden sm:flex rounded-full bg-[#FFFEF7] border-2 border-orange-100 p-1">
            {(["IDR", "USD"] as const).map((c) => (
              <button key={c} onClick={() => setCurrency(c)} aria-pressed={currency === c} className={`rounded-full px-2.5 py-1.5 text-xs font-extrabold transition ${currency === c ? "bg-[#FFC837] text-zinc-900 shadow-md" : "text-zinc-500 hover:text-zinc-900"}`}>
                {c === "IDR" ? "Rp" : "$"}
              </button>
            ))}
          </div>
          <Link href="/keranjang" className="hidden md:inline-flex items-center gap-2 rounded-full bg-zinc-900 px-4 py-2.5 text-xs font-extrabold text-[#FFC837] shadow-lg transition duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-zinc-800 hover:-translate-y-0.5 active:scale-[0.98]">
            {t.cart}
            {cartCount > 0 ? (
              <span className="grid h-5 min-w-5 place-items-center rounded-full bg-[#FFC837] px-1 text- font-extrabold text-zinc-900 tabular-nums">{cartCount}</span>
            ) : (
              <span className="grid h-5 w-5 place-items-center rounded-full bg-[#FFC837] text-xs text-zinc-900">→</span>
            )}
          </Link>
        </div>
      </nav>

      <div className="lg:hidden flex gap-2 overflow-x-auto no-scrollbar px-4 pb-3">
        {links.map((m) => {
          const aktif = isActive(m.href);
          return (
            <Link
              key={m.href}
              href={m.href}
              aria-current={aktif ? "page" : undefined}
              className={`shrink-0 rounded-full px-4 py-2 text-xs font-extrabold border-2 transition ${aktif ? "bg-[#FFC837] border-amber-300 text-zinc-900 shadow-md" : "bg-[#FFFEF7] border-orange-100 text-zinc-500 hover:text-zinc-900"}`}
            >
              {m.teks}
              {m.href === "/keranjang" && cartCount > 0 && (
                <span className="ml-1.5 inline-grid h-5 min-w-5 place-items-center rounded-full bg-zinc-900 px-1 text- font-extrabold text-[#FFC837] tabular-nums">{cartCount}</span>
              )}
            </Link>
          );
        })}
      </div>
    </header>
  );
}