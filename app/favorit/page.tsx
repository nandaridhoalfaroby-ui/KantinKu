"use client";
import { useCallback, useEffect, useState } from "react";
import { menu, Menu } from "@/data/menu";
import KartuMenu from "@/components/KartuMenu";
import { useLang } from "@/components/LanguageProvider";
import Link from "next/link";

function readFavorites(): Menu[] {
  try {
    const raw: unknown = JSON.parse(localStorage.getItem("favorit") || "[]");
    if (!Array.isArray(raw)) return [];
    const ids = [...new Set(raw.filter((v): v is number => typeof v === "number" && Number.isFinite(v)))];
    // Urutan ikut urutan favorit, bukan urutan menu.
    return ids
      .map((id) => menu.find((m) => m.id === id))
      .filter((m): m is Menu => Boolean(m));
  } catch {
    return [];
  }
}

export default function FavoritPage() {
  const { t } = useLang();
  const [data, setData] = useState<Menu[] | null>(null);

  const refresh = useCallback(() => setData(readFavorites()), []);

  useEffect(() => {
    refresh();
    window.addEventListener("storage", refresh);
    window.addEventListener("focus", refresh);
    window.addEventListener("favorit-changed", refresh);
    return () => {
      window.removeEventListener("storage", refresh);
      window.removeEventListener("focus", refresh);
      window.removeEventListener("favorit-changed", refresh);
    };
  }, [refresh]);

  if (data === null) {
    return (
      <div className="mx-auto max-w-6xl space-y-5 animate-pulse" aria-busy="true">
        <div className="h-28 rounded-3xl bg-zinc-900" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {[0, 1, 2].map((i) => (
            <div key={i} className="h-56 rounded-3xl bg-[#FFFEF7] border-2 border-orange-100" />
          ))}
        </div>
      </div>
    );
  }

  if (data.length === 0) {
    return (
      <div className="mx-auto max-w-xl">
        <div className="overflow-hidden rounded-3xl bg-[#FFFBEB] border-2 border-orange-100 shadow-sm text-center">
          <div className="bg-gradient-to-r from-[#FFC837] to-orange-400 px-6 py-8">
            <p className="text-5xl">♡</p>
          </div>
          <div className="p-6 md:p-8">
            <h2 className="font-extrabold text-xl text-zinc-900">{t.favEmpty}</h2>
            <p className="text-sm font-medium text-zinc-600 mt-1">{t.favEmptyDesc}</p>
            <Link href="/menu" className="mt-6 inline-flex items-center gap-2 rounded-full bg-zinc-900 px-6 py-3 text-sm font-extrabold text-[#FFC837] shadow-lg transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] hover:-translate-y-0.5 active:scale-[0.98]">
              {t.findFood}
              <span className="grid h-5 w-5 place-items-center rounded-full bg-[#FFC837] text-xs text-zinc-900">→</span>
            </Link>
          </div>
        </div>
        <div className="mt-4 grid grid-cols-3 gap-3">
          {[
            ["/menu", "🍔", t.menu],
            ["/keranjang", "🛒", t.cart],
            ["/riwayat", "🧾", t.orders],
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
    <div className="mx-auto max-w-6xl space-y-5">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-zinc-900 to-zinc-800 p-6 md:p-7 shadow-xl">
        <div className="absolute -right-8 -top-10 h-32 w-32 rounded-full bg-[#FFC837]/20" />
        <div className="relative flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFC837]/15 border border-[#FFC837]/40 px-3 py-1.5 text-xs font-extrabold text-[#FFC837]">{t.favBadge}</span>
            <h1 className="mt-3 text-3xl md:text-4xl font-extrabold tracking-tight text-white leading-tight">
              {t.favHead} <span className="text-[#FFC837]">♥</span>
            </h1>
            <p className="mt-1 text-sm font-medium text-white/60">{t.favSub}</p>
          </div>
          <span className="rounded-full bg-white/10 border border-white/20 px-4 py-2 text-sm font-extrabold text-white tabular-nums">
            ❤ {data.length} {t.items}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {data.map((m) => (
          <KartuMenu key={m.id} m={m} />
        ))}
      </div>

      <Link href="/menu" className="flex items-center justify-between gap-4 rounded-3xl bg-zinc-900 p-5 shadow-lg transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] hover:-translate-y-0.5 active:scale-[0.99] group">
        <div>
          <p className="font-extrabold text-white">{t.favNew}</p>
          <p className="mt-0.5 text-sm font-medium text-white/60">{t.favNewDesc}</p>
        </div>
        <span className="shrink-0 rounded-full bg-[#FFC837] px-4 py-2.5 text-sm font-extrabold text-zinc-900 transition-colors group-hover:bg-[#FFD95E]">{t.findMenu}</span>
      </Link>
    </div>
  );
}