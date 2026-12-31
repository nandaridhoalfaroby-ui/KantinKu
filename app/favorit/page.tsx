"use client";
import { useEffect, useState } from "react";
import { menu, Menu } from "@/data/menu";
import KartuMenu from "@/components/KartuMenu";
import { useLang } from "@/components/LanguageProvider";
import Link from "next/link";

export default function FavoritPage() {
  const { t } = useLang();
  const [data, setData] = useState<Menu[] | null>(null);

  useEffect(() => {
    try {
      const fav: number[] = JSON.parse(localStorage.getItem("favorit") || "[]");
      setData(menu.filter(m => fav.includes(m.id)));
    } catch {
      setData([]);
    }
  }, []);

  if (data === null) {
    return (
      <div className="mx-auto max-w-6xl space-y-5 animate-pulse">
        <div className="h-28 rounded- bg-zinc-900" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {[0, 1, 2].map(i => <div key={i} className="h-56 rounded- bg-[#FFFEF7] border-2 border-orange-100" />)}
        </div>
      </div>
    );
  }

  if (data.length === 0) {
    return (
      <div className="mx-auto max-w-xl">
        <div className="overflow-hidden rounded- bg-[#FFFBEB] border-2 border-orange-100 shadow-sm text-center">
          <div className="bg-gradient-to-r from-pink-400 via-rose-300 to-[#FFC837] px-6 py-8">
            <p className="text-5xl">♡</p>
          </div>
          <div className="p-6 md:p-8">
            <h2 className="font-black text-xl text-zinc-900">{t.favEmpty}</h2>
            <p className="text-sm font-medium text-zinc-600 mt-1">{t.favEmptyDesc}</p>
            <Link href="/menu" className="mt-6 inline-flex items-center gap-2 rounded-full bg-zinc-900 px-6 py-3 text-sm font-black text-[#FFC837] shadow-lg hover:-translate-y-0.5 transition">
              {t.findFood}
              <span className="grid h-5 w-5 place-items-center rounded-full bg-[#FFC837] text- text-zinc-900">→</span>
            </Link>
          </div>
        </div>
        <div className="mt-4 grid grid-cols-3 gap-3">
          <Link href="/menu" className="rounded- bg-[#FFFEF7] border-2 border-orange-100 p-4 text-center hover:-translate-y-1 transition"><p className="text-2xl">🍔</p><p className="mt-1 text-xs font-black text-zinc-900">{t.menu}</p></Link>
          <Link href="/keranjang" className="rounded- bg-[#FEF3C7] border-2 border-amber-100 p-4 text-center hover:-translate-y-1 transition"><p className="text-2xl">🛒</p><p className="mt-1 text-xs font-black text-zinc-900">{t.cart}</p></Link>
          <Link href="/riwayat" className="rounded- bg-[#F5F3FF] border-2 border-violet-100 p-4 text-center hover:-translate-y-1 transition"><p className="text-2xl">🧾</p><p className="mt-1 text-xs font-black text-zinc-900">{t.orders}</p></Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl space-y-5">
      <div className="relative overflow-hidden rounded- bg-gradient-to-br from-zinc-900 via-rose-900 to-pink-800 p-6 md:p-7 shadow-xl">
        <div className="absolute -right-8 -top-10 h-32 w-32 rounded-full bg-[#FFC837]/20" />
        <div className="absolute -left-6 -bottom-8 h-28 w-28 rounded-full bg-pink-400/20" />
        <div className="relative flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFE4E6] px-3 py-1.5 text- font-black text-red-700">{t.favBadge}</span>
            <h1 className="mt-3 text-3xl md:text-4xl font-black tracking-tight text-white leading-tight">
              {t.favHead} <span className="text-[#FFC837]">♥</span>
            </h1>
            <p className="mt-1 text-sm font-medium text-white/60">{t.favSub}</p>
          </div>
          <span className="rounded-full bg-white/10 border border-white/20 backdrop-blur px-4 py-2 text-sm font-black text-white">
            ❤ {data.length} {t.items}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {data.map(m => <KartuMenu key={m.id} m={m} />)}
      </div>

      <Link href="/menu" className="flex items-center justify-between rounded- bg-zinc-900 p-5 shadow-lg hover:-translate-y-0.5 transition group">
        <div>
          <p className="font-black text-white">{t.favNew}</p>
          <p className="mt-0.5 text-sm font-medium text-white/60">{t.favNewDesc}</p>
        </div>
        <span className="shrink-0 rounded-full bg-[#FFC837] px-4 py-2.5 text-sm font-black text-zinc-900 group-hover:bg-[#FFD95E]">{t.findMenu}</span>
      </Link>
    </div>
  );
}