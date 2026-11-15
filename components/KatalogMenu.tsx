"use client";
import { useState } from "react";
import { menu } from "@/data/menu";
import KartuMenu from "./KartuMenu";

const KATEGORI = ["Semua", "Makanan", "Minuman", "Camilan"] as const;

const WARNA_CHIP: Record<string, string> = {
  Semua: "bg-zinc-900 text-[#FFC837] border-zinc-900",
  Makanan: "bg-orange-100 text-orange-700 border-orange-200",
  Minuman: "bg-sky-100 text-sky-700 border-sky-200",
  Camilan: "bg-violet-100 text-violet-700 border-violet-200",
};

export default function KatalogMenu() {
  const [cari, setCari] = useState("");
  const [kat, setKat] = useState("Semua");
  const [urut, setUrut] = useState("awal");

  let hasil = menu.filter(b => {
    const q = cari.toLowerCase();
    const matchCari = b.nama.toLowerCase().includes(q);
    const matchKat = kat === "Semua" || b.kategori === kat;
    return matchCari && matchKat;
  });

  hasil = [...hasil].sort((a,b) => {
    if (urut === "murah") return a.harga - b.harga;
    if (urut === "mahal") return b.harga - a.harga;
    if (urut === "nama") return a.nama.localeCompare(b.nama);
    return a.id - b.id;
  });

  const resetFilter = () => {
    setCari("");
    setKat("Semua");
    setUrut("awal");
  };

  return (
    <div className="space-y-5">
      {/* FILTER BAR MODERN */}
      <div className="rounded- bg-[#FFFBEB] border-2 border-orange-100 p-4 md:p-5 shadow-sm space-y-4">
        <div className="flex flex-wrap gap-3">
          <div className="relative flex-1 min-w-">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400 text-base">⌕</span>
            <input
              value={cari}
              onChange={e=>setCari(e.target.value)}
              placeholder="Cari menu enak... 🍔"
              className="w-full pl-11 pr-4 py-3 rounded-full bg-[#FFFEF7] border-2 border-orange-100 text-sm font-medium text-zinc-800 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-[#FFC837] focus:border-[#FFC837] transition-all"
            />
          </div>

          <select
            value={urut}
            onChange={e=>setUrut(e.target.value)}
            className="px-4 py-3 rounded-full bg-zinc-900 text-[#FFC837] text-sm font-black focus:outline-none focus:ring-2 focus:ring-[#FFC837] cursor-pointer shrink-0"
          >
            <option value="awal">✨ Urutan awal</option>
            <option value="murah">💸 Harga termurah</option>
            <option value="mahal">💰 Harga termahal</option>
            <option value="nama">🔤 Nama A-Z</option>
          </select>
        </div>

        {/* CHIP KATEGORI WARNA-WARNI */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text- font-black tracking-widest text-zinc-400 mr-1">KATEGORI:</span>
          {KATEGORI.map((k) => {
            const aktif = kat === k;
            return (
              <button
                key={k}
                onClick={() => setKat(k)}
                className={`rounded-full border-2 px-4 py-2 text-xs font-black transition hover:-translate-y-0.5 ${
                  aktif
                    ? "bg-zinc-900 text-[#FFC837] border-zinc-900 shadow-md scale-[1.03]"
                    : `${WARNA_CHIP[k]} hover:shadow-sm`
                }`}
              >
                {k === "Semua" ? "✨ Semua" : k === "Makanan" ? "🍔 Makanan" : k === "Minuman" ? "🥤 Minuman" : "🍟 Camilan"}
              </button>
            );
          })}
          <span className="ml-auto inline-flex items-center gap-1.5 rounded-full bg-[#FFC837] px-3 py-1.5 text- font-black text-zinc-900">
            🎟️ {hasil.length} menu
          </span>
        </div>
      </div>

      {/* HASIL */}
      {hasil.length === 0 ? (
        <div className="overflow-hidden rounded- bg-[#FFFBEB] border-2 border-dashed border-orange-200 text-center shadow-sm">
          <div className="bg-gradient-to-r from-[#FFC837] via-amber-300 to-orange-300 px-6 py-6">
            <p className="text-4xl">🍽️</p>
          </div>
          <div className="p-6 md:p-8">
            <p className="font-black text-zinc-900 text-lg">Menu tidak ditemukan.</p>
            <p className="mt-1 text-sm font-medium text-zinc-500">Coba kata kunci lain bro, atau reset filternya.</p>
            <button onClick={resetFilter} className="mt-4 inline-flex items-center gap-2 rounded-full bg-zinc-900 px-5 py-2.5 text-sm font-black text-[#FFC837] shadow-md hover:-translate-y-0.5 transition">
              ↺ Reset Filter
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {hasil.map(m => <KartuMenu key={m.id} m={m} />)}
        </div>
      )}
    </div>
  );
}