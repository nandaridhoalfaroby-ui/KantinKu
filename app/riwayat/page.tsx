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

const num = (v: unknown): number =>
  typeof v === "number" && Number.isFinite(v) ? v : 0;

function readHistory(): R[] {
  try {
    const raw: unknown = JSON.parse(localStorage.getItem("riwayat") || "[]");
    if (!Array.isArray(raw)) return [];
    return raw.flatMap((row) => {
      const r = row as Partial<R>;
      if (!r || typeof r !== "object") return [];
      const items = Array.isArray(r.items)
        ? r.items.filter(
            (it): it is Item =>
              typeof it?.id === "number" &&
              typeof it?.jumlah === "number" && Number.isFinite(it.jumlah) &&
              typeof it?.harga === "number" && Number.isFinite(it.harga)
          )
        : undefined;
      return [{
        nama: typeof r.nama === "string" && r.nama.trim() ? r.nama : "-",
        jumlahMenu: num(r.jumlahMenu),
        total: num(r.total),
        // Hanya dua mata uang yang dikenal app ini. Kode lain bikin
        // Intl.NumberFormat ngelempar RangeError dan halaman mati.
        currency: r.currency === "USD" ? "USD" : "IDR",
        waktu: typeof r.waktu === "string" ? r.waktu : "",
        detail: typeof r.detail === "string" ? r.detail : "",
        items,
        subtotal: num(r.subtotal),
        diskon: num(r.diskon),
        ongkir: num(r.ongkir),
        cara: r.cara === "antar" ? "antar" : "ambil",
        kelas: typeof r.kelas === "string" ? r.kelas : "",
      }];
    });
  } catch {
    return [];
  }
}

export default function RiwayatPage() {
  const { t, lang, name, formatDate } = useLang();
  const [list, setList] = useState<R[] | null>(null);

  useEffect(() => {
    setList(readHistory());
  }, []);

  const hapusRiwayat = () => {
    if (confirm(t.confirmClear)) {
      localStorage.removeItem("riwayat");
      setList([]);
    }
  };

  const moneyOf = (r: R, n: number) =>
    new Intl.NumberFormat(lang === "en" ? "en-US" : "id-ID", {
      style: "currency",
      currency: r.currency === "USD" ? "USD" : "IDR",
      minimumFractionDigits: r.currency === "USD" ? 2 : 0,
      maximumFractionDigits: r.currency === "USD" ? 2 : 0,
    }).format(Number.isFinite(n) ? n : 0);

  const strukDari = (r: R) => {
    if (!r.items || r.items.length === 0) return r.detail;
    let teks = `${t.thanks}, ${r.nama}!\n`;
    r.items.forEach((it) => {
      const m = menu.find((x) => x.id === it.id);
      teks += `${m ? name(m) : `#${it.id}`} x${it.jumlah} = ${moneyOf(r, it.harga * it.jumlah)}\n`;
    });
    teks += `${t.subtotal}: ${moneyOf(r, r.subtotal || r.total)}\n`;
    if ((r.diskon ?? 0) > 0) teks += `${t.discount}: -${moneyOf(r, r.diskon ?? 0)}\n`;
    teks += r.cara === "antar"
      ? `${t.deliveredTo} ${r.kelas}: ${moneyOf(r, r.ongkir ?? 0)}\n`
      : `${t.pickedUp}\n`;
    teks += `${t.totalPay}: ${moneyOf(r, r.total)}`;
    return teks;
  };

  if (list === null) {
    return (
      <div className="mx-auto max-w-3xl space-y-5 animate-pulse" aria-busy="true">
        <div className="h-28 rounded-3xl bg-zinc-900" />
        <div className="h-48 rounded-3xl bg-[#FFFEF7] border-2 border-orange-100" />
        <div className="h-48 rounded-3xl bg-[#FFFEF7] border-2 border-orange-100" />
      </div>
    );
  }

  if (list.length === 0) {
    return (
      <div className="mx-auto max-w-xl">
        <div className="overflow-hidden rounded-3xl bg-[#FFFBEB] border-2 border-orange-100 shadow-sm text-center">
          <div className="bg-gradient-to-r from-[#FFC837] to-orange-400 px-6 py-8">
            <p className="text-5xl">🧾</p>
          </div>
          <div className="p-6 md:p-8">
            <h2 className="font-extrabold text-xl text-zinc-900">{t.ordersEmpty}</h2>
            <p className="text-sm font-medium text-zinc-600 mt-1">{t.ordersEmptyDesc}</p>
            <Link href="/menu" className="mt-6 inline-flex items-center gap-2 rounded-full bg-zinc-900 px-6 py-3 text-sm font-extrabold text-[#FFC837] shadow-lg transition duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] hover:-translate-y-0.5 hover:bg-zinc-800 active:scale-[0.98]">
              {t.orderNow.replace(" →", "")}
              <span className="grid h-5 w-5 place-items-center rounded-full bg-[#FFC837] text-xs text-zinc-900">→</span>
            </Link>
          </div>
        </div>
        <div className="mt-4 grid grid-cols-3 gap-3">
          {[
            ["/menu", "🍔", t.menu],
            ["/keranjang", "🛒", t.cart],
            ["/favorit", "❤", t.favorites],
          ].map(([href, icon, label]) => (
            <Link key={href} href={href} className="rounded-3xl bg-[#FFFEF7] border-2 border-orange-100 p-4 text-center transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] hover:-translate-y-1 active:scale-[0.98]">
              <p className="text-2xl">{icon}</p>
              <p className="mt-1 text-xs font-extrabold text-zinc-900">{label}</p>
            </Link>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <div className="relative overflow-hidden rounded-3xl bg-zinc-900 p-6 md:p-7 shadow-xl">
        <div className="absolute -right-8 -top-10 h-32 w-32 rounded-full bg-[#FFC837]/20" />
        <div className="relative flex flex-wrap justify-between items-center gap-4">
          <div>
            <span className="inline-flex rounded-full bg-[#FFC837] px-3 py-1 text-xs font-extrabold text-zinc-900">{t.ordersBadge}</span>
            <h1 className="mt-2 text-2xl md:text-3xl font-extrabold tracking-tight text-white leading-tight">{t.ordersHead}</h1>
            <p className="mt-1 text-sm font-medium text-white/60">
              <span className="font-extrabold text-[#FFC837] tabular-nums">
                {list.length} {list.length === 1 ? t.orderSingular : t.ordersCount}
              </span>
            </p>
          </div>
          <button onClick={hapusRiwayat} className="rounded-full bg-[#FFE4E6] border-2 border-red-200 px-4 py-2.5 text-xs font-extrabold text-red-700 shadow-md transition duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-red-100 hover:-translate-y-0.5 active:scale-[0.98]">
            {t.clearHistory}
          </button>
        </div>
      </div>

      <div className="space-y-3">
        {list.map((r, i) => {
          const nomor = list.length - i;
          return (
            <div key={`${r.waktu}-${r.total}-${i}`} className="rounded-3xl bg-[#FFFEF7] border-2 border-orange-100 p-4 md:p-5 shadow-sm transition duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] hover:-translate-y-0.5 hover:shadow-md">
              <div className="flex items-center justify-between gap-3 flex-wrap">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-orange-400 to-amber-400 text-lg text-white shadow-md">🧾</span>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-base font-extrabold text-zinc-900 leading-tight truncate">{r.nama}</span>
                      <span className="inline-flex items-center rounded-full bg-[#FFFBEB] border border-orange-100 px-2.5 py-0.5 text-xs font-extrabold text-zinc-700 tabular-nums">
                        #{String(nomor).padStart(2, "0")}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs font-bold text-zinc-500 tabular-nums">🕒 {formatDate(r.waktu)} • {r.jumlahMenu} {t.items}</p>
                  </div>
                </div>
                <span className="rounded-full bg-[#FFC837] border-2 border-amber-300 px-3.5 py-1.5 text-sm font-extrabold text-zinc-900 shadow-sm tabular-nums">
                  {moneyOf(r, r.total)}
                </span>
              </div>
              <div className="mt-4 rounded-2xl bg-[#FFFBEB] border-2 border-dashed border-orange-200 p-3.5">
                <p className="text-xs font-extrabold tracking-widest text-zinc-400">{t.orderDetail}</p>
                <pre className="mt-1.5 whitespace-pre-line text-sm leading-relaxed font-mono font-bold text-zinc-800">
                  {strukDari(r)}
                </pre>
              </div>
            </div>
          );
        })}
      </div>

      <Link href="/menu" className="flex items-center justify-between gap-4 rounded-3xl bg-zinc-900 p-5 shadow-lg transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] hover:-translate-y-0.5 active:scale-[0.99] group">
        <div>
          <p className="font-extrabold text-white">{t.hungryAgain}</p>
          <p className="mt-0.5 text-sm font-medium text-white/60">{t.hungryAgainDesc}</p>
        </div>
        <span className="shrink-0 rounded-full bg-[#FFC837] px-4 py-2.5 text-sm font-extrabold text-zinc-900 transition-colors group-hover:bg-[#FFD95E]">{t.orderAgain}</span>
      </Link>
    </div>
  );
}