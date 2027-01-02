"use client";
import { menu } from "@/data/menu";
import { notFound } from "next/navigation";
import { use, useState, useEffect } from "react";
import Link from "next/link";
import { useLang } from "@/components/LanguageProvider";

type Keranjang = { id: number; jumlah: number };

const WARNA: Record<string, string> = {
  makanan: "from-orange-400 via-amber-400 to-[#FFC837]",
  minuman: "from-sky-400 via-cyan-400 to-teal-300",
  camilan: "from-violet-400 via-purple-400 to-pink-400",
};

function readIds(key: string): number[] {
  try {
    const raw: unknown = JSON.parse(localStorage.getItem(key) || "[]");
    if (!Array.isArray(raw)) return [];
    return [...new Set(raw.filter((v): v is number => typeof v === "number" && Number.isFinite(v)))];
  } catch {
    return [];
  }
}

function readCart(): Keranjang[] {
  try {
    const raw: unknown = JSON.parse(localStorage.getItem("keranjang") || "[]");
    if (!Array.isArray(raw)) return [];
    return raw.filter(
      (row): row is Keranjang =>
        typeof (row as Keranjang)?.id === "number" &&
        typeof (row as Keranjang)?.jumlah === "number" &&
        Number.isFinite((row as Keranjang).jumlah) &&
        (row as Keranjang).jumlah > 0
    );
  } catch {
    return [];
  }
}

export default function DetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { t, lang, name, desc, cat, money, price, currency } = useLang();
  const { id: idParam } = use(params);
  const id = Number(idParam);
  const item = Number.isInteger(id) ? menu.find((m) => m.id === id) : undefined;

  const [jml, setJml] = useState(1);
  const [pesan, setPesan] = useState<{ ok: boolean; text: string } | null>(null);
  const [fav, setFav] = useState(false);

  useEffect(() => {
    setFav(readIds("favorit").includes(id));
  }, [id]);

  const toggleFav = () => {
    const f = readIds("favorit");
    const baru = f.includes(id) ? f.filter((x) => x !== id) : [...f, id];
    localStorage.setItem("favorit", JSON.stringify(baru));
    setFav(baru.includes(id));
    // Dua nama event: FavoritPage dengerin "favorit-changed",
    // komponen lama mungkin masih dengerin "favorit-berubah".
    window.dispatchEvent(new Event("favorit-changed"));
    window.dispatchEvent(new Event("favorit-berubah"));
  };

  if (!item) notFound();

  if (item.stok === 0) {
    return (
      <div className="mx-auto max-w-2xl">
        <div className="overflow-hidden rounded-3xl bg-[#FFFBEB] border-2 border-orange-100 shadow-sm text-center">
          <div className="bg-gradient-to-r from-[#FFC837] to-orange-400 px-6 py-8">
            <div className="mx-auto grid h-16 w-16 place-items-center rounded-3xl bg-[#FFFEF7] border-2 border-orange-100 text-3xl shadow-xl -rotate-3">{item.emoji}</div>
          </div>
          <div className="p-6 md:p-8">
            <h1 className="text-2xl font-extrabold tracking-tight text-zinc-900">{name(item)} {t.soldOutHead}</h1>
            <p className="mt-1 text-sm font-medium text-zinc-600">{desc(item)}</p>
            <div className="mt-6 flex flex-wrap justify-center gap-2">
              <button
                onClick={toggleFav}
                aria-pressed={fav}
                className={`inline-flex items-center gap-2 rounded-full border-2 px-6 py-3 text-sm font-extrabold transition duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] hover:-translate-y-0.5 active:scale-[0.98] ${fav ? "bg-[#FFE4E6] border-red-200 text-red-700" : "bg-[#FFFEF7] border-orange-100 text-zinc-900"}`}
              >
                {fav ? t.favorited : t.favorite}
              </button>
              <Link href="/menu" className="inline-flex items-center gap-2 rounded-full bg-zinc-900 px-7 py-3 text-sm font-extrabold text-[#FFC837] shadow-lg transition duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] hover:-translate-y-0.5 active:scale-[0.98]">{t.backMenu}</Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const handleTambah = () => {
    if (jml < 1) return setPesan({ ok: false, text: t.minQty });
    const keranjang = readCart();
    const ada = keranjang.find((k) => k.id === id);
    const totalMau = (ada?.jumlah || 0) + jml;
    if (totalMau > item.stok) {
      return setPesan({ ok: false, text: `${t.notEnough} ${item.stok}, ${t.inCartAlready} ${ada?.jumlah || 0}` });
    }
    const baru = ada
      ? keranjang.map((k) => (k.id === id ? { ...k, jumlah: totalMau } : k))
      : [...keranjang, { id, jumlah: jml }];
    localStorage.setItem("keranjang", JSON.stringify(baru));
    window.dispatchEvent(new Event("keranjang-berubah"));
    setPesan({ ok: true, text: t.added });
  };

  return (
    <div className="mx-auto max-w-5xl space-y-4">
      <Link href="/menu" className="inline-flex items-center gap-1.5 text-sm font-extrabold text-zinc-500 transition-colors hover:text-zinc-900">{t.allMenu}</Link>
      <div className="grid md:grid-cols-[1.1fr_0.9fr] gap-5">
        <div className="relative overflow-hidden rounded-3xl border-2 border-orange-100 shadow-sm flex flex-col">
          <div className={`relative bg-gradient-to-br ${WARNA[item.kategori] ?? WARNA.makanan} p-7 md:p-8 pb-16 flex-1`}>
            <div className="absolute -right-6 -top-6 h-32 w-32 rounded-full bg-white/20" />
            <div className="relative">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex rounded-full bg-[#FFFEF7]/90 px-3 py-1.5 text-xs font-extrabold tracking-wider text-zinc-800 border border-white/60 shadow-sm">{item.emoji} {cat(item)}</span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#DCFCE7] border border-emerald-200 px-3 py-1.5 text-xs font-extrabold text-emerald-800 shadow-sm tabular-nums">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" /> {t.stockLabel} {item.stok}
                </span>
              </div>
              <p className="mt-6 text-7xl md:text-8xl drop-shadow-sm">{item.emoji}</p>
              <h1 className="mt-4 text-4xl md:text-5xl font-extrabold tracking-tight leading-[0.95] text-zinc-900">{name(item)}</h1>
              <p className="mt-3 max-w-md text-sm leading-relaxed font-medium text-zinc-800/80">{desc(item)}</p>
            </div>
          </div>
          <div className="bg-[#FFFBEB] p-6 md:p-7 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs font-extrabold tracking-widest text-zinc-500">{t.unitPrice}</p>
              <p className="mt-1 text-4xl font-extrabold text-zinc-900 leading-none tabular-nums">{price(item)}</p>
            </div>
            <p className="rounded-full bg-[#FFC837] px-4 py-2 text-sm font-extrabold text-zinc-900 shadow-sm tabular-nums">{t.total} {money(item.harga[currency] * jml)} • {jml} {t.portions}</p>
          </div>
        </div>

        <div className="rounded-3xl bg-[#FFFEF7] border-2 border-orange-100 p-6 md:p-7 shadow-sm flex flex-col">
          <p className="text-xs font-extrabold tracking-widest text-zinc-500">{t.setOrder}</p>
          <div className="mt-4 flex items-center gap-3 rounded-full bg-[#FFFBEB] border-2 border-orange-100 p-1.5">
            <button aria-label="-" disabled={jml <= 1} onClick={() => setJml((v) => Math.max(1, v - 1))} className="h-11 w-11 shrink-0 rounded-full bg-[#FFFEF7] border-2 border-orange-100 grid place-items-center font-extrabold text-xl text-zinc-900 transition duration-300 hover:bg-[#FFFBEB] hover:scale-105 active:scale-95 disabled:opacity-35 disabled:cursor-not-allowed disabled:hover:scale-100">−</button>
            <div className="flex-1 text-center">
              <span className="text-xl font-extrabold text-zinc-900 tabular-nums">{jml}</span>
              <span className="ml-1 text-xs font-bold text-zinc-600">{t.portions}</span>
              <div className="mx-auto mt-1 h-1.5 w-24 rounded-full bg-orange-100 overflow-hidden">
                <div className="h-full rounded-full bg-gradient-to-r from-amber-400 to-orange-400 transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)]" style={{ width: `${Math.min(100, (jml / item.stok) * 100)}%` }} />
              </div>
            </div>
            <button aria-label="+" disabled={jml >= item.stok} onClick={() => setJml((v) => Math.min(item.stok, v + 1))} className="h-11 w-11 shrink-0 rounded-full bg-zinc-900 grid place-items-center font-extrabold text-xl text-[#FFC837] transition duration-300 hover:bg-zinc-800 hover:scale-105 active:scale-95 disabled:opacity-35 disabled:cursor-not-allowed disabled:hover:scale-100">+</button>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3">
            <button onClick={toggleFav} aria-pressed={fav} className={`rounded-full py-4 text-sm font-extrabold border-2 transition duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] flex items-center justify-center gap-1.5 hover:-translate-y-0.5 active:scale-[0.98] ${fav ? "bg-[#FFE4E6] border-red-200 text-red-700 shadow-sm" : "bg-[#FFFBEB] border-orange-100 text-zinc-900 hover:bg-orange-100"}`}>
              {fav ? t.favorited : t.favorite}
            </button>
            <button onClick={handleTambah} className="rounded-full bg-zinc-900 py-4 text-sm font-extrabold text-[#FFC837] shadow-lg transition duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-zinc-800 hover:-translate-y-0.5 active:scale-[0.98]">
              {t.addCart}
            </button>
          </div>

          {pesan && (
            <div role="status" className={`mt-4 rounded-2xl border-2 px-4 py-3 text-sm font-bold ${pesan.ok ? "bg-[#DCFCE7] border-emerald-200 text-emerald-800" : "bg-[#FFE4E6] border-red-200 text-red-700"}`}>
              {pesan.text}
            </div>
          )}

          <div className="mt-auto pt-8 space-y-3">
            <div className="rounded-2xl bg-[#FFFBEB] border-2 border-orange-100 p-4">
              <p className="text-xs font-extrabold text-zinc-900">{t.tips}</p>
              <p className="mt-1.5 text-xs font-medium leading-relaxed text-zinc-600">
                {t.useCode} <span className="font-extrabold text-zinc-900 bg-[#FFC837] border border-amber-300 rounded-full px-2.5 py-0.5">{lang === "en" ? "SAVE10" : "HEMAT10"}</span> {t.tipsDesc}
              </p>
            </div>
            <div className="flex gap-2">
              <Link href="/menu" className="flex-1 text-center rounded-full bg-[#FFFBEB] border-2 border-orange-100 py-3 text-sm font-extrabold text-zinc-900 transition-colors hover:bg-orange-100">{t.keepShopping}</Link>
              <Link href="/keranjang" className="flex-1 text-center rounded-full bg-[#FFC837] border-2 border-amber-300 py-3 text-sm font-extrabold text-zinc-900 transition-colors hover:bg-[#FFD95E]">{t.cartArrow}</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}