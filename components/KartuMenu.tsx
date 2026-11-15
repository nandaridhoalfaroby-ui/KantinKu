"use client";
import { useState, useEffect } from "react";
import { Menu, rupiah } from "@/data/menu";
import Link from "next/link";

const WARNA_KATEGORI: Record<string, { banner: string; chip: string; emoji: string }> = {
  Makanan: { banner: "from-orange-400 via-amber-400 to-[#FFC837]", chip: "bg-orange-100 text-orange-700 border-orange-200", emoji: "🍔" },
  Minuman: { banner: "from-sky-400 via-cyan-400 to-teal-300", chip: "bg-sky-100 text-sky-700 border-sky-200", emoji: "🥤" },
  Camilan: { banner: "from-violet-400 via-purple-400 to-pink-400", chip: "bg-violet-100 text-violet-700 border-violet-200", emoji: "🍟" },
};

export default function KartuMenu({ m }: { m: Menu }) {
  const [fav, setFav] = useState(false);
  useEffect(() => {
    const f: number[] = JSON.parse(localStorage.getItem("favorit") || "[]");
    setFav(f.includes(m.id));
  }, [m.id]);

  const toggleFav = (e: React.MouseEvent) => {
    e.preventDefault();
    const f: number[] = JSON.parse(localStorage.getItem("favorit") || "[]");
    const baru = f.includes(m.id) ? f.filter(x=>x!==m.id) : [...f, m.id];
    localStorage.setItem("favorit", JSON.stringify(baru));
    setFav(!fav);
    window.dispatchEvent(new Event("favorit-berubah"));
  };

  const habis = m.stok === 0;
  const w = WARNA_KATEGORI[m.kategori] ?? WARNA_KATEGORI["Makanan"];

  return (
    <div className={`relative overflow-hidden rounded- border-2 transition-all hover:-translate-y-1 hover:shadow-xl ${
      habis
        ? "bg-[#F3EEE2] border-orange-100 opacity-80"
        : "bg-[#FFFEF7] border-orange-100 hover:border-amber-200 shadow-sm"
    }`}>
      {/* BANNER GRADIENT PER KATEGORI */}
      <div className={`relative bg-gradient-to-br ${w.banner} px-4 pt-4 pb-10`}>
        <div className="absolute -right-4 -top-4 h-20 w-20 rounded-full bg-white/20" />
        <div className="relative flex items-start justify-between gap-2">
          <span className="inline-flex rounded-full bg-[#FFFEF7]/90 backdrop-blur px-3 py-1 text- font-black text-zinc-800 border border-white/60 shadow-sm">
            {w.emoji} {m.kategori}
          </span>
          <button
            onClick={toggleFav}
            aria-label="Favorit"
            className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border-2 text- font-black shadow-md transition hover:scale-110 active:scale-95 ${
              fav
                ? "bg-[#FFE4E6] border-red-200 text-red-600"
                : "bg-[#FFFEF7] border-orange-100 text-zinc-400 hover:text-red-500"
            }`}
          >
            {fav ? "♥" : "♡"}
          </button>
        </div>
        <p className="relative mt-3 text-5xl drop-shadow-sm">{w.emoji}</p>
        {habis && (
          <span className="absolute bottom-3 left-4 rounded-full bg-zinc-900 px-3 py-1 text- font-black tracking-widest text-[#FFC837]">HABIS</span>
        )}
        {!habis && m.stok <= 3 && (
          <span className="absolute bottom-3 left-4 rounded-full bg-red-500 px-3 py-1 text- font-black tracking-widest text-white shadow-md">🔥 SISA {m.stok}!</span>
        )}
      </div>

      {/* ISI */}
      <div className="p-4 -mt-6 relative">
        <div className="rounded-2xl bg-[#FFFEF7] border border-orange-100 p-3.5 shadow-sm">
          <Link href={`/menu/${m.id}`} className={habis ? "pointer-events-none" : ""}>
            <h3 className="font-black text- text-zinc-900 leading-tight line-clamp-1">{m.nama}</h3>
            <p className="mt-1.5 text-xs font-bold text-zinc-500">
              {habis ? "Stok habis, cek menu lain yuk" : m.stok <= 3 ? `Cepetan, tinggal ${m.stok} porsi!` : `Stok ${m.stok} • Siap disajikan`}
            </p>
          </Link>

          <div className="mt-3 flex items-center justify-between gap-2">
            <p className="text- font-black text-zinc-900 leading-none">{rupiah(m.harga)}</p>
            {habis ? (
              <span className="rounded-full bg-[#E9E2CE] border border-orange-100 px-4 py-2 text-xs font-black text-zinc-500 cursor-not-allowed">
                Habis
              </span>
            ) : (
              <Link
                href={`/menu/${m.id}`}
                className="inline-flex items-center gap-1.5 rounded-full bg-zinc-900 px-4 py-2 text-xs font-black text-[#FFC837] shadow-md hover:bg-zinc-800 hover:-translate-y-0.5 transition"
              >
                + Keranjang
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}