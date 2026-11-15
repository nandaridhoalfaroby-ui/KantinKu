"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const menu = [
  { href: "/", teks: "🏠 Beranda" },
  { href: "/menu", teks: "🍽 Menu" },
  { href: "/favorit", teks: "❤️ Favorit" },
  { href: "/keranjang", teks: "🛒 Keranjang" },
  { href: "/pesanan", teks: "🧾 Pesanan" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b-2 border-amber-100 bg-[#FFFBEB]/95 backdrop-blur-md shadow-[0_4px_20px_rgba(255,200,55,0.15)]">
      {/* Strip gradient atas */}
      <div className="h-1 bg-gradient-to-r from-[#FFC837] via-amber-400 to-orange-400" />

      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        {/* LOGO KANTINKU */}
        <Link href="/" className="flex items-center gap-2.5 shrink-0 group">
          <span className="grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-br from-[#FFC837] via-amber-400 to-orange-400 border-2 border-amber-200 text-xl shadow-md group-hover:rotate-6 group-hover:scale-105 transition">
            🍽️
          </span>
          <span className="leading-none">
            <span className="block text-lg font-black tracking-tight text-zinc-900">
              Kantin<span className="bg-gradient-to-r from-amber-500 to-orange-500 bg-clip-text text-transparent">Ku</span>
            </span>
            <span className="mt-0.5 block text- font-black tracking-[0.18em] text-amber-600">PESAN • BAYAR • GAS!</span>
          </span>
        </Link>

        {/* MENU DESKTOP */}
        <div className="hidden md:flex items-center gap-1 rounded-full bg-[#FFFEF7] border-2 border-orange-100 p-1.5 shadow-sm">
          {menu.map((m) => {
            const aktif = pathname === m.href || (m.href !== "/" && pathname.startsWith(m.href));
            return (
              <Link
                key={m.href}
                href={m.href}
                className={`rounded-full px-3.5 py-2 text- font-black transition-all whitespace-nowrap ${
                  aktif
                    ? "bg-[#FFC837] border border-amber-300 text-zinc-900 shadow-md scale-[1.02]"
                    : "text-zinc-500 hover:bg-[#FFFBEB] hover:text-zinc-900"
                }`}
              >
                {m.teks}
              </Link>
            );
          })}
        </div>

        {/* CTA KERANJANG */}
        <Link
          href="/keranjang"
          className="inline-flex items-center gap-2 rounded-full bg-zinc-900 px-4 py-2.5 text-xs font-black text-[#FFC837] shadow-lg hover:bg-zinc-800 hover:-translate-y-0.5 transition-all shrink-0"
        >
          🛒 Keranjang
          <span className="grid h-5 w-5 place-items-center rounded-full bg-[#FFC837] text- text-zinc-900">→</span>
        </Link>
      </nav>

      {/* Mobile */}
      <div className="md:hidden flex gap-2 overflow-x-auto no-scrollbar px-4 pb-3">
        {menu.map((m) => {
          const aktif = pathname === m.href || (m.href !== "/" && pathname.startsWith(m.href));
          return (
            <Link
              key={m.href}
              href={m.href}
              className={`shrink-0 rounded-full px-4 py-2 text-xs font-black border-2 transition ${
                aktif
                  ? "bg-[#FFC837] border-amber-300 text-zinc-900 shadow-md"
                  : "bg-[#FFFEF7] border-orange-100 text-zinc-500 hover:text-zinc-900"
              }`}
            >
              {m.teks}
            </Link>
          );
        })}
      </div>
    </header>
  );
}