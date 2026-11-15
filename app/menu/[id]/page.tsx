"use client";
import { menu, rupiah } from "@/data/menu";
import { notFound } from "next/navigation";
import { use, useState, useEffect } from "react";
import Link from "next/link";

type Keranjang = { id: number; jumlah: number };

const WARNA_KATEGORI: Record<string, { banner: string; emoji: string }> = {
  Makanan: { banner: "from-orange-400 via-amber-400 to-[#FFC837]", emoji: "🍔" },
  Minuman: { banner: "from-sky-400 via-cyan-400 to-teal-300", emoji: "🥤" },
  Camilan: { banner: "from-violet-400 via-purple-400 to-pink-400", emoji: "🍟" },
};

export default function DetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id: idParam } = use(params);
  const id = Number(idParam);
  const item = menu.find((m) => m.id === id);

  const [jml, setJml] = useState(1);
  const [pesan, setPesan] = useState("");
  const [fav, setFav] = useState(false);

  useEffect(() => {
    const f: number[] = JSON.parse(localStorage.getItem("favorit") || "[]");
    setFav(f.includes(id));
  }, [id]);

  const toggleFav = () => {
    const f: number[] = JSON.parse(localStorage.getItem("favorit") || "[]");
    const baru = f.includes(id) ? f.filter((x) => x !== id) : [...f, id];
    localStorage.setItem("favorit", JSON.stringify(baru));
    setFav(!fav);
    window.dispatchEvent(new Event("favorit-berubah"));
  };

  if (!item) notFound();

  if (item.stok === 0) {
    return (
      <div className="mx-auto max-w-2xl">
        <div className="overflow-hidden rounded- bg-[#FFFBEB] border-2 border-orange-100 shadow-sm text-center">
          <div className="bg-gradient-to-r from-[#FFC837] via-amber-300 to-orange-300 px-6 py-8">
            <div className="mx-auto grid h-16 w-16 place-items-center rounded- bg-[#FFFEF7] border-2 border-orange-100 text-3xl shadow-xl -rotate-3">😥</div>
          </div>
          <div className="p-6 md:p-8">
            <h1 className="text-2xl font-black tracking-tight text-zinc-900">{item.nama} lagi habis</h1>
            <p className="mt-1 text-sm font-medium text-zinc-600">Coba cek menu lain dulu ya</p>
            <Link href="/menu" className="mt-6 inline-flex items-center gap-2 rounded-full bg-zinc-900 px-7 py-3 text-sm font-black text-[#FFC837] shadow-lg hover:-translate-y-0.5 transition">← Balik ke Menu</Link>
          </div>
        </div>
      </div>
    );
  }

  const handleTambah = () => {
    setPesan("");
    if (jml < 1) return setPesan("Jumlah minimal 1");
    const keranjang: Keranjang[] = JSON.parse(localStorage.getItem("keranjang") || "[]");
    const ada = keranjang.find((k) => k.id === id);
    const totalMau = (ada?.jumlah || 0) + jml;
    if (totalMau > item.stok) return setPesan(`Stok gak cukup. Sisa ${item.stok}, di keranjang udah ada ${ada?.jumlah || 0}`);
    const baru = ada ? keranjang.map((k) => (k.id === id ? { ...k, jumlah: totalMau } : k)) : [...keranjang, { id, jumlah: jml }];
    localStorage.setItem("keranjang", JSON.stringify(baru));
    window.dispatchEvent(new Event("keranjang-berubah"));
    setPesan("Ditambahkan ke keranjang ✓");
  };

  const w = WARNA_KATEGORI[item.kategori] ?? WARNA_KATEGORI["Makanan"];

  return (
    <div className="mx-auto max-w-5xl space-y-4">
      <Link href="/menu" className="inline-flex items-center gap-1.5 text-sm font-black text-zinc-500 hover:text-zinc-900 transition">← Semua Menu</Link>

      <div className="grid md:grid-cols-[1.1fr_0.9fr] gap-5">
        {/* KIRI - INFO + BANNER GRADIENT */}
        <div className="relative overflow-hidden rounded- border-2 border-orange-100 shadow-sm flex flex-col min-h-">
          <div className={`relative bg-gradient-to-br ${w.banner} p-7 md:p-8 pb-16 flex-1`}>
            <div className="absolute -right-6 -top-6 h-32 w-32 rounded-full bg-white/20" />
            <div className="relative">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex rounded-full bg-[#FFFEF7]/90 backdrop-blur px-3 py-1.5 text- font-black tracking-wider text-zinc-800 border border-white/60 shadow-sm">{w.emoji} {item.kategori}</span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#DCFCE7] border border-emerald-200 px-3 py-1.5 text- font-black text-emerald-800 shadow-sm">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" /> STOK {item.stok}
                </span>
              </div>
              <p className="mt-6 text-7xl md:text-8xl drop-shadow-sm">{w.emoji}</p>
              <h1 className="mt-4 text-4xl md:text-5xl font-black tracking-tight leading-[0.95] text-zinc-900">{item.nama}</h1>
              <p className="mt-3 max-w-md text-sm leading-relaxed font-medium text-zinc-800/80">
                Dibuat fresh setiap hari, porsi pas buat anak kost tapi rasa bintang lima.
                Pesan sekarang, tinggal ambil di kantin.
              </p>
            </div>
          </div>

          <div className="bg-[#FFFBEB] p-6 md:p-7 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text- font-black tracking-widest text-zinc-500">HARGA SATUAN</p>
              <p className="mt-1 text-4xl font-black text-zinc-900 leading-none">{rupiah(item.harga)}</p>
            </div>
            <p className="rounded-full bg-[#FFC837] px-4 py-2 text-sm font-black text-zinc-900 shadow-sm">Total <span className="font-black">{rupiah(item.harga * jml)}</span> • {jml} porsi</p>
          </div>
        </div>

        {/* KANAN - ACTION */}
        <div className="rounded- bg-[#FFFEF7] border-2 border-orange-100 p-6 md:p-7 shadow-sm flex flex-col">
          <p className="text- font-black tracking-widest text-zinc-500">ATUR PESANAN</p>

          <div className="mt-4 flex items-center gap-3 rounded-full bg-[#FFFBEB] border-2 border-orange-100 p-1.5">
            <button onClick={() => setJml(v => Math.max(1, v-1))} className="h-11 w-11 shrink-0 rounded-full bg-[#FFFEF7] border-2 border-orange-100 grid place-items-center font-black text-xl text-zinc-900 hover:bg-[#FFFBEB] hover:scale-105 transition">−</button>
            <div className="flex-1 text-center">
              <span className="text-xl font-black text-zinc-900">{jml}</span>
              <span className="ml-1 text-xs font-bold text-zinc-600">porsi</span>
              <div className="mx-auto mt-1 h-1.5 w-24 rounded-full bg-orange-100 overflow-hidden">
                <div className="h-full rounded-full bg-gradient-to-r from-amber-400 to-orange-400 transition-all" style={{ width: `${Math.min(100, (jml / item.stok) * 100)}%` }} />
              </div>
            </div>
            <button onClick={() => setJml(v => Math.min(item.stok, v+1))} className="h-11 w-11 shrink-0 rounded-full bg-zinc-900 grid place-items-center font-black text-xl text-[#FFC837] hover:bg-zinc-800 hover:scale-105 transition">+</button>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3">
            <button onClick={toggleFav} className={`rounded-full py-4 text-sm font-black border-2 transition flex items-center justify-center gap-1.5 hover:-translate-y-0.5 ${fav ? "bg-[#FFE4E6] border-red-200 text-red-700 shadow-sm" : "bg-[#FFFBEB] border-orange-100 text-zinc-900 hover:bg-orange-100"}`}>
              {fav ? "♥ Favorit" : "♡ Favorit"}
            </button>
            <button onClick={handleTambah} className="rounded-full bg-zinc-900 py-4 text-sm font-black text-[#FFC837] shadow-lg hover:bg-zinc-800 hover:-translate-y-0.5 active:translate-y-0 transition-all">
              + Keranjang
            </button>
          </div>

          {pesan && (
            <div className={`mt-4 rounded-2xl border-2 px-4 py-3 text-sm font-bold ${pesan.includes("✓") ? "bg-[#DCFCE7] border-emerald-200 text-emerald-800" : "bg-[#FFE4E6] border-red-200 text-red-700"}`}>
              {pesan}
            </div>
          )}

          <div className="mt-auto pt-8 space-y-3">
            <div className="rounded-2xl bg-[#FFFBEB] border-2 border-orange-100 p-4">
              <p className="text-xs font-black text-zinc-900">💡 Tips jajan hemat:</p>
              <p className="mt-1.5 text-xs font-medium leading-relaxed text-zinc-600">Pakai kode <span className="font-black text-zinc-900 bg-[#FFC837] border border-amber-300 rounded-full px-2.5 py-0.5">HEMAT10</span> di keranjang buat diskon 10% min. 20k</p>
            </div>
            <div className="flex gap-2">
              <Link href="/menu" className="flex-1 text-center rounded-full bg-[#FFFBEB] border-2 border-orange-100 py-3 text-sm font-black text-zinc-900 hover:bg-orange-100 transition">Lanjut Belanja</Link>
              <Link href="/keranjang" className="flex-1 text-center rounded-full bg-[#FFC837] border-2 border-amber-300 py-3 text-sm font-black text-zinc-900 hover:bg-[#FFD95E] transition">Keranjang →</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}