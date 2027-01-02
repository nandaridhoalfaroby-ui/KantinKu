"use client";
import { useState, useEffect } from "react";
import { Menu } from "@/data/menu";
import { useLang } from "@/components/LanguageProvider";
import Link from "next/link";

const WARNA: Record<string, string> = {
  makanan: "from-orange-400 via-amber-400 to-[#FFC837]",
  minuman: "from-sky-400 via-cyan-400 to-teal-300",
  camilan: "from-violet-400 via-purple-400 to-pink-400",
};

function readIds(): number[] {
  try {
    const raw: unknown = JSON.parse(localStorage.getItem("favorit") || "[]");
    if (!Array.isArray(raw)) return [];
    return [...new Set(raw.filter((v): v is number => typeof v === "number" && Number.isFinite(v)))];
  } catch {
    return [];
  }
}

export default function KartuMenu({ m }: { m: Menu }) {
  const { t, name, cat, price } = useLang();
  const [fav, setFav] = useState(false);

  useEffect(() => {
    const sync = () => setFav(readIds().includes(m.id));
    sync();
    window.addEventListener("favorit-changed", sync);
    window.addEventListener("favorit-berubah", sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("favorit-changed", sync);
      window.removeEventListener("favorit-berubah", sync);
      window.removeEventListener("storage", sync);
    };
  }, [m.id]);

  const toggleFav = (e: React.MouseEvent) => {
    e.preventDefault();
    const f = readIds();
    const baru = f.includes(m.id) ? f.filter((x) => x !== m.id) : [...f, m.id];
    localStorage.setItem("favorit", JSON.stringify(baru));
    setFav(baru.includes(m.id));
    window.dispatchEvent(new Event("favorit-changed"));
    window.dispatchEvent(new Event("favorit-berubah"));
  };

  const habis = m.stok === 0;

  return (
    <div className={`relative overflow-hidden rounded-3xl border-2 transition duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] hover:-translate-y-1 hover:shadow-xl ${habis ? "bg-[#F3EEE2] border-orange-100" : "bg-[#FFFEF7] border-orange-100 hover:border-amber-200 shadow-sm"}`}>
      <div className={`relative bg-gradient-to-br ${WARNA[m.kategori] ?? WARNA.makanan} px-4 pt-4 pb-10 ${habis ? "opacity-70 saturate-50" : ""}`}>
        <div className="absolute -right-4 -top-4 h-20 w-20 rounded-full bg-white/20" />
        <div className="relative flex items-start justify-between gap-2">
          <span className="inline-flex rounded-full bg-[#FFFEF7]/90 px-3 py-1 text-xs font-extrabold text-zinc-800 border border-white/60 shadow-sm">
            {m.emoji} {cat(m)}
          </span>
          <button
            onClick={toggleFav}
            aria-label={t.favorite}
            aria-pressed={fav}
            className={`relative z-10 grid h-9 w-9 shrink-0 place-items-center rounded-full border-2 text-base font-extrabold shadow-md transition duration-300 hover:scale-110 active:scale-95 ${fav ? "bg-[#FFE4E6] border-red-200 text-red-600" : "bg-[#FFFEF7] border-orange-100 text-zinc-400 hover:text-red-500"}`}
          >
            {fav ? "♥" : "♡"}
          </button>
        </div>
        <p className="relative mt-3 text-5xl drop-shadow-sm">{m.emoji}</p>
        {habis && <span className="absolute bottom-3 left-4 rounded-full bg-zinc-900 px-3 py-1 text-xs font-extrabold tracking-widest text-[#FFC837]">{t.soldOut}</span>}
        {!habis && m.stok <= 3 && <span className="absolute bottom-3 left-4 rounded-full bg-red-500 px-3 py-1 text-xs font-extrabold tracking-widest text-white shadow-md tabular-nums">🔥 {t.left} {m.stok}!</span>}
      </div>

      <div className="p-4 -mt-6 relative">
        <div className="rounded-2xl bg-[#FFFEF7] border border-orange-100 p-3.5 shadow-sm">
          <h3 className="font-extrabold text-base text-zinc-900 leading-tight line-clamp-1">
            <Link href={`/menu/${m.id}`} className="after:absolute after:inset-0">
              {name(m)}
            </Link>
          </h3>
          <p className="mt-1.5 text-xs font-bold text-zinc-500 tabular-nums">
            {habis ? t.soldOutDesc : m.stok <= 3 ? `${t.hurry} ${m.stok} ${t.portionsLeft}` : `${t.stock} ${m.stok} • ${t.ready}`}
          </p>
          <div className="mt-3 flex items-center justify-between gap-2">
            <p className="text-base font-extrabold text-zinc-900 leading-none tabular-nums">{price(m)}</p>
            {habis ? (
              <span className="rounded-full bg-[#E9E2CE] border border-orange-100 px-4 py-2 text-xs font-extrabold text-zinc-500 cursor-not-allowed">{t.soldOutBtn}</span>
            ) : (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-zinc-900 px-4 py-2 text-xs font-extrabold text-[#FFC837] shadow-md">
                {t.addCart}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}