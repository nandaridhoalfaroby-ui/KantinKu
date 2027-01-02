"use client";
import Link from "next/link";
import { menu } from "@/data/menu";
import { useLang } from "@/components/LanguageProvider";

export default function Home() {
  const { t, name, price } = useLang();
  const nasi = menu.find((m) => m.kategori === "makanan" && m.stok > 0) ?? menu[0];
  const teh = menu.find((m) => m.kategori === "minuman" && m.stok > 0) ?? menu[1];
  const tersedia = menu.filter((m) => m.stok > 0).length;

  return (
    <div className="space-y-6">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#FFFBEB] via-[#FEF3C7] to-[#FDE68A] border-2 border-orange-100 px-6 py-10 md:px-10 md:py-14 shadow-sm">
        <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-orange-300/40 blur-3xl" />
        <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-amber-300/40 blur-3xl" />
        <div className="relative flex flex-wrap items-center gap-8">
          <div className="flex-1 min-w- max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#FFFEF7] border-2 border-orange-100 px-3.5 py-1.5 text-xs font-extrabold tracking-wider text-zinc-600 shadow-sm">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500"></span>
              {t.openToday}
            </div>
            <h1 className="mt-5 text-4xl md:text-6xl font-extrabold tracking-tight leading-[0.95] text-zinc-900">
              {t.hero1}
              <br />
              {t.hero2a} <span className="bg-zinc-900 text-[#FFC837] px-3 rounded-2xl inline-block mt-1 rotate-[-1deg]">{t.brand}</span> {t.hero2b}
            </h1>
            <p className="mt-4 max-w-xl text-base md:text-lg leading-relaxed font-medium text-zinc-600">{t.heroDesc}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/menu" className="inline-flex items-center gap-2 justify-center rounded-full bg-zinc-900 px-7 py-3.5 text-sm font-extrabold text-[#FFC837] shadow-lg transition duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-zinc-800 hover:-translate-y-0.5 active:scale-[0.98]">
                {t.viewMenu}
                <span className="grid h-5 w-5 place-items-center rounded-full bg-[#FFC837] text-xs text-zinc-900">→</span>
              </Link>
              <Link href="/riwayat" className="inline-flex items-center gap-2 justify-center rounded-full bg-[#FFFEF7] border-2 border-orange-100 px-7 py-3.5 text-sm font-extrabold text-zinc-800 shadow-sm transition duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-[#FFFBEB] hover:-translate-y-0.5 active:scale-[0.98]">
                {t.checkOrders}
              </Link>
            </div>
            <div className="mt-8 flex items-center gap-3">
              <div className="flex -space-x-2">
                <div className="grid h-8 w-8 place-items-center rounded-full bg-orange-400 border-2 border-[#FFFBEB] text-sm">😋</div>
                <div className="grid h-8 w-8 place-items-center rounded-full bg-zinc-800 border-2 border-[#FFFBEB] text-sm">🍔</div>
                <div className="grid h-8 w-8 place-items-center rounded-full bg-amber-300 border-2 border-[#FFFBEB] text-sm">🥤</div>
              </div>
              <p className="text-xs font-medium text-zinc-500">
                <span className="font-extrabold text-zinc-900 tabular-nums">{tersedia}</span> {t.socialProof}
              </p>
            </div>
          </div>

          {(nasi || teh) && (
            <div className="relative hidden md:block w-80 shrink-0">
              {nasi && (
                <div className="rounded-3xl bg-[#FFFEF7] border-2 border-orange-100 p-4 shadow-xl rotate-2">
                  <div className="flex items-center gap-3">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-orange-400 to-amber-400 text-2xl shadow-md">{nasi.emoji}</span>
                    <div className="flex-1 min-w-0">
                      <p className="font-extrabold text-zinc-900 text-sm truncate">{name(nasi)}</p>
                      <p className="text-xs font-bold text-zinc-500 tabular-nums">{t.stock} {nasi.stok}</p>
                    </div>
                    <span className="shrink-0 rounded-full bg-[#FFC837] px-2.5 py-1 text-xs font-extrabold text-zinc-900 tabular-nums">{price(nasi)}</span>
                  </div>
                </div>
              )}
              {teh && (
                <div className="mt-3 ml-6 rounded-3xl bg-zinc-900 p-4 shadow-xl -rotate-1">
                  <div className="flex items-center gap-3">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-sky-400 to-teal-400 text-2xl">{teh.emoji}</span>
                    <div className="flex-1 min-w-0">
                      <p className="font-extrabold text-white text-sm truncate">{name(teh)}</p>
                      <p className="text-xs font-bold text-white/60">{t.fresh}</p>
                    </div>
                    <span className="shrink-0 rounded-full bg-[#FFC837] px-2.5 py-1 text-xs font-extrabold text-zinc-900 tabular-nums">{price(teh)}</span>
                  </div>
                </div>
              )}
              <span className="absolute -top-3 -right-2 rotate-6 rounded-full bg-red-500 px-3 py-1.5 text-xs font-extrabold text-white shadow-lg">{t.bestSeller}</span>
            </div>
          )}
        </div>
      </div>

      <div className="grid sm:grid-cols-3 gap-4">
        {[
          ["/menu", "⚡", "from-orange-400 to-amber-400", t.fast, t.fastDesc],
          ["/menu", "📦", "from-amber-400 to-[#FFC837]", t.realtime, t.realtimeDesc],
          ["/keranjang", "🎟", "from-zinc-800 to-zinc-900", t.promoTitle, t.promoDesc],
        ].map(([href, icon, grad, title, desc]) => (
          <Link key={title} href={href} className="rounded-3xl bg-[#FFFEF7] border-2 border-orange-100 p-5 transition duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] hover:-translate-y-1 hover:shadow-lg active:scale-[0.99]">
            <span className={`inline-grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br ${grad} text-2xl text-white shadow-md`}>{icon}</span>
            <p className="mt-3 font-extrabold text-zinc-900">{title}</p>
            <p className="mt-1 text-sm font-medium text-zinc-500">{desc}</p>
          </Link>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-zinc-900 p-6 md:p-7 shadow-xl">
        <div>
          <p className="text-xs font-extrabold tracking-widest text-[#FFC837]">{t.promoToday}</p>
          <h2 className="mt-1 text-xl font-extrabold text-white">{t.promoHead}</h2>
          <p className="mt-1 text-sm font-medium text-white/60">{t.promoSub}</p>
        </div>
        <Link href="/menu" className="inline-flex items-center gap-2 rounded-full bg-[#FFC837] px-6 py-3 text-sm font-extrabold text-zinc-900 transition duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-[#FFD95E] hover:-translate-y-0.5 active:scale-[0.98]">{t.orderNow}</Link>
      </div>
    </div>
  );
}