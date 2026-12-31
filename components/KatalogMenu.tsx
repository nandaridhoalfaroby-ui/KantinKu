"use client";
import { useState } from "react";
import { menu, KategoriKey } from "@/data/menu";
import { useLang } from "@/components/LanguageProvider";
import KartuMenu from "./KartuMenu";

export default function KatalogMenu() {
  const { t, lang, currency } = useLang();
  const [cari, setCari] = useState("");
  const [kat, setKat] = useState<"semua" | KategoriKey>("semua");
  const [urut, setUrut] = useState("awal");

  const kategori: { key: "semua" | KategoriKey; label: string }[] = [
    { key: "semua", label: t.all },
    { key: "makanan", label: t.makanan },
    { key: "minuman", label: t.minuman },
    { key: "camilan", label: t.camilan },
  ];

  let hasil = menu.filter(b => {
    const q = cari.toLowerCase();
    const matchCari = b.nama.id.toLowerCase().includes(q) || b.nama.en.toLowerCase().includes(q);
    const matchKat = kat === "semua" || b.kategori === kat;
    return matchCari && matchKat;
  });

  hasil = [...hasil].sort((a, b) => {
    if (urut === "murah") return a.harga[currency] - b.harga[currency];
    if (urut === "mahal") return b.harga[currency] - a.harga[currency];
    if (urut === "nama") return a.nama[lang].localeCompare(b.nama[lang]);
    return a.id - b.id;
  });

  const resetFilter = () => { setCari(""); setKat("semua"); setUrut("awal"); };

  return (
    <div className="space-y-5">
      <div className="rounded- bg-[#FFFBEB] border-2 border-orange-100 p-4 md:p-5 shadow-sm space-y-4">
        <div className="flex flex-wrap gap-3">
          <div className="relative flex-1 min-w-">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400 text-base">⌕</span>
            <input value={cari} onChange={e => setCari(e.target.value)} placeholder={t.search}
              className="w-full pl-11 pr-4 py-3 rounded-full bg-[#FFFEF7] border-2 border-orange-100 text-sm font-medium text-zinc-800 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-[#FFC837] focus:border-[#FFC837] transition-all" />
          </div>
          <select value={urut} onChange={e => setUrut(e.target.value)}
            className="px-4 py-3 rounded-full bg-zinc-900 text-[#FFC837] text-sm font-black focus:outline-none focus:ring-2 focus:ring-[#FFC837] cursor-pointer shrink-0">
            <option value="awal">{t.sortDefault}</option>
            <option value="murah">{t.sortCheap}</option>
            <option value="mahal">{t.sortExpensive}</option>
            <option value="nama">{t.sortName}</option>
          </select>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="text- font-black tracking-widest text-zinc-400 mr-1">{t.category}</span>
          {kategori.map((k) => (
            <button key={k.key} onClick={() => setKat(k.key)}
              className={`rounded-full border-2 px-4 py-2 text-xs font-black transition hover:-translate-y-0.5 ${kat === k.key ? "bg-zinc-900 text-[#FFC837] border-zinc-900 shadow-md scale-[1.03]" : "bg-[#FFFEF7] border-orange-100 text-zinc-600 hover:shadow-sm"}`}>
              {k.label}
            </button>
          ))}
          <span className="ml-auto inline-flex items-center gap-1.5 rounded-full bg-[#FFC837] px-3 py-1.5 text- font-black text-zinc-900">
            🎟 {hasil.length} {t.items}
          </span>
        </div>
      </div>

      {hasil.length === 0 ? (
        <div className="overflow-hidden rounded- bg-[#FFFBEB] border-2 border-dashed border-orange-200 text-center shadow-sm">
          <div className="bg-gradient-to-r from-[#FFC837] via-amber-300 to-orange-300 px-6 py-6">
            <p className="text-4xl">🍽</p>
          </div>
          <div className="p-6 md:p-8">
            <p className="font-black text-zinc-900 text-lg">{t.notFoundMenu}</p>
            <p className="mt-1 text-sm font-medium text-zinc-500">{t.notFoundMenuDesc}</p>
            <button onClick={resetFilter} className="mt-4 inline-flex items-center gap-2 rounded-full bg-zinc-900 px-5 py-2.5 text-sm font-black text-[#FFC837] shadow-md hover:-translate-y-0.5 transition">
              {t.reset}
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {hasil.map(m => <KartuMenu key={m.id} m={m} />)}
        </div>
      )}
    </div>
  );
}