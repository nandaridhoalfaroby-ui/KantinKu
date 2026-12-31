"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { menu } from "@/data/menu";
import { useLang } from "@/components/LanguageProvider";

type Item = { id: number; jumlah: number; harga: number };
type R = {
  nama: string; jumlahMenu: number; total: number; currency?: string;
  waktu: string; detail: string;
  items?: Item[]; subtotal?: number; diskon?: number; ongkir?: number;
  cara?: "ambil" | "antar"; kelas?: string;
};

const WARNA_KARTU = [
  { bg: "bg-[#FFFEF7]", border: "border-orange-100", nomor: "bg-gradient-to-br from-orange-400 to-amber-400" },
  { bg: "bg-[#FEF3C7]", border: "border-amber-100", nomor: "bg-gradient-to-br from-amber-400 to-yellow-400" },
  { bg: "bg-[#F5F3FF]", border: "border-violet-100", nomor: "bg-gradient-to-br from-violet-400 to-purple-500" },
];

export default function RiwayatPage() {
  const { t, lang, name, formatDate } = useLang();
  const [list, setList] = useState<R[]>([]);

  useEffect(() => {
    setList(JSON.parse(localStorage.getItem("riwayat") || "[]"));
  }, []);

  const hapusRiwayat = () => {
    if (confirm(t.confirmClear)) {
      localStorage.removeItem("riwayat");
      setList([]);
    }
  };

  const moneyOf = (r: R, n: number) =>
    new Intl.NumberFormat(lang === "en" ? "en-US" : "id-ID", {
      style: "currency", currency: r.currency || "IDR",
      minimumFractionDigits: r.currency === "USD" ? 2 : 0,
      maximumFractionDigits: r.currency === "USD" ? 2 : 0,
    }).format(n);

  // Struk dibangun dari DATA, bahasa ngikutin toggle aktif.
  // Pesanan lama yang belum punya data item tampil dari teks aslinya.
  const strukDari = (r: R) => {
    if (!r.items || r.items.length === 0) return r.detail;
    let teks = `${t.thanks}, ${r.nama}!\n`;
    r.items.forEach((it) => {
      const m = menu.find((x) => x.id === it.id);
      teks += `${m ? name(m) : `#${it.id}`} x${it.jumlah} = ${moneyOf(r, it.harga * it.jumlah)}\n`;
    });
    teks += `${t.subtotal}: ${moneyOf(r, r.subtotal ?? r.total)}\n`;
    if ((r.diskon ?? 0) > 0) teks += `${t.discount}: -${moneyOf(r, r.diskon!)}\n`;
    teks += r.cara === "antar"
      ? `${t.deliveredTo} ${r.kelas}: ${moneyOf(r, r.ongkir ?? 0)}\n`
      : `${t.pickedUp}\n`;
    teks += `${t.totalPay}: ${moneyOf(r, r.total)}`;
    return teks;
  };

  if (list.length === 0) {
    return (
      <div className="mx-auto max-w-xl">
        <div className="overflow-hidden rounded- bg-[#FFFBEB] border-2 border-orange-100 shadow-sm text-center">
          <div className="bg-gradient-to-r from-[#FFC837] via-amber-300 to-orange-300 px-6 py-8">
            <p className="text-5xl">🧾</p>
          </div>
          <div className="p-6 md:p-8">
            <h2 className="font-black text-xl text-zinc-900">{t.ordersEmpty}</h2>
            <p className="text-sm font-medium text-zinc-600 mt-1">{t.ordersEmptyDesc}</p>
            <Link href="/menu" className="mt-6 inline-flex items-center gap-2 rounded-full bg-zinc-900 px-6 py-3 text-sm font-black text-[#FFC837] shadow-lg hover:-translate-y-0.5 hover:bg-zinc-800 transition-all">
              {t.orderNow.replace(" →", "")}
              <span className="grid h-5 w-5 place-items-center rounded-full bg-[#FFC837] text- text-zinc-900">→</span>
            </Link>
          </div>
        </div>
        <div className="mt-4 grid grid-cols-3 gap-3">
          <Link href="/menu" className="rounded- bg-[#FFFEF7] border-2 border-orange-100 p-4 text-center hover:-translate-y-1 transition"><p className="text-2xl">🍔</p><p className="mt-1 text-xs font-black text-zinc-900">{t.menu}</p></Link>
          <Link href="/keranjang" className="rounded- bg-[#FEF3C7] border-2 border-amber-100 p-4 text-center hover:-translate-y-1 transition"><p className="text-2xl">🛒</p><p className="mt-1 text-xs font-black text-zinc-900">{t.cart}</p></Link>
          <Link href="/favorit" className="rounded- bg-[#F5F3FF] border-2 border-violet-100 p-4 text-center hover:-translate-y-1 transition"><p className="text-2xl">❤</p><p className="mt-1 text-xs font-black text-zinc-900">{t.favorites}</p></Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <div className="relative overflow-hidden rounded- bg-zinc-900 p-6 md:p-7 shadow-xl">
        <div className="absolute -right-8 -top-10 h-32 w-32 rounded-full bg-[#FFC837]/20" />
        <div className="absolute -left-6 -bottom-8 h-28 w-28 rounded-full bg-orange-400/20" />
        <div className="relative flex flex-wrap justify-between items-center gap-4">
          <div>
            <span className="inline-flex rounded-full bg-[#FFC837] px-3 py-1 text- font-black text-zinc-900">{t.ordersBadge}</span>
            <h1 className="mt-2 text-2xl md:text-3xl font-black tracking-tight text-white leading-tight">{t.ordersHead}</h1>
            <p className="mt-1 text-sm font-medium text-white/60">
              <span className="font-black text-[#FFC837]">{list.length} {t.ordersCount}</span>
            </p>
          </div>
          <button onClick={hapusRiwayat} className="rounded-full bg-[#FFE4E6] border-2 border-red-200 px-4 py-2.5 text-xs font-black text-red-700 hover:bg-red-100 hover:-translate-y-0.5 transition shadow-md">
            {t.clearHistory}
          </button>
        </div>
      </div>

      <div className="space-y-3">
        {list.map((r, i) => {
          const w = WARNA_KARTU[i % WARNA_KARTU.length];
          const nomor = list.length - i;
          return (
            <div key={i} className={`rounded- ${w.bg} border-2 ${w.border} p-4 md:p-5 shadow-sm hover:-translate-y-0.5 hover:shadow-md transition`}>
              <div className="flex items-center justify-between gap-3 flex-wrap">
                <div className="flex items-center gap-3">
                  <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-2xl ${w.nomor} text-lg text-white shadow-md`}>🧾</span>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text- font-black text-zinc-900 leading-tight">{r.nama}</span>
                      <span className="inline-flex items-center rounded-full bg-[#FFFBEB] border border-orange-100 px-2.5 py-0.5 text- font-black text-zinc-700">
                        #{String(nomor).padStart(2, "0")}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs font-bold text-zinc-500">🕒 {formatDate(r.waktu)} • {r.jumlahMenu} {t.items}</p>
                  </div>
                </div>
                <span className="rounded-full bg-[#FFC837] border-2 border-amber-300 px-3.5 py-1.5 text-sm font-black text-zinc-900 shadow-sm">
                  {moneyOf(r, r.total)}
                </span>
              </div>
              <div className="mt-4 rounded-2xl bg-[#FFFBEB] border-2 border-dashed border-orange-200 p-3.5">
                <p className="text- font-black tracking-widest text-zinc-400">{t.orderDetail}</p>
                <pre className="mt-1.5 whitespace-pre-line text- leading-relaxed font-mono font-bold text-zinc-800">
                  {strukDari(r)}
                </pre>
              </div>
            </div>
          );
        })}
      </div>

      <Link href="/menu" className="flex items-center justify-between rounded- bg-zinc-900 p-5 shadow-lg hover:-translate-y-0.5 transition group">
        <div>
          <p className="font-black text-white">{t.hungryAgain}</p>
          <p className="mt-0.5 text-sm font-medium text-white/60">{t.hungryAgainDesc}</p>
        </div>
        <span className="shrink-0 rounded-full bg-[#FFC837] px-4 py-2.5 text-sm font-black text-zinc-900 group-hover:bg-[#FFD95E]">{t.orderAgain}</span>
      </Link>
    </div>
  );
}