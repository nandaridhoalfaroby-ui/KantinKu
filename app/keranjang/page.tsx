"use client";
import { useState, useEffect } from "react";
import { menu, PROMO_MIN, ONGKIR } from "@/data/menu";
import { useLang } from "@/components/LanguageProvider";
import Link from "next/link";

type Keranjang = { id: number; jumlah: number };

function readCart(): Keranjang[] {
  try {
    const raw: unknown = JSON.parse(localStorage.getItem("keranjang") || "[]");
    if (!Array.isArray(raw)) return [];
    const merged = new Map<number, number>();
    for (const row of raw) {
      const id = (row as Keranjang)?.id;
      const jumlah = (row as Keranjang)?.jumlah;
      const m = menu.find((x) => x.id === id);
      if (!m || typeof jumlah !== "number" || !Number.isFinite(jumlah)) continue;
      merged.set(id, Math.min((merged.get(id) ?? 0) + Math.max(Math.floor(jumlah), 0), m.stok));
    }
    return [...merged.entries()]
      .filter(([, jumlah]) => jumlah > 0)
      .map(([id, jumlah]) => ({ id, jumlah }));
  } catch {
    return [];
  }
}

export default function KeranjangPage() {
  const { t, lang, currency, name, cat, money } = useLang();
  const [keranjang, setKeranjang] = useState<Keranjang[] | null>(null);
  const [kode, setKode] = useState("");
  const [promoAktif, setPromoAktif] = useState(false);
  const [pesanPromo, setPesanPromo] = useState<{ ok: boolean; text: string } | null>(null);
  const [cara, setCara] = useState<"ambil" | "antar">("ambil");
  const [nama, setNama] = useState("");
  const [kelas, setKelas] = useState("");
  const [struk, setStruk] = useState("");

  useEffect(() => {
    setKeranjang(readCart());
  }, []);

  const items = keranjang ?? [];

  const simpan = (baru: Keranjang[]) => {
    localStorage.setItem("keranjang", JSON.stringify(baru));
    setKeranjang(baru);
    window.dispatchEvent(new Event("keranjang-berubah"));
  };

  const subtotal = items.reduce((s, k) => {
    const m = menu.find((x) => x.id === k.id);
    return s + (m ? m.harga[currency] * k.jumlah : 0);
  }, 0);

  const diskonMentah = promoAktif && subtotal >= PROMO_MIN[currency] ? subtotal * 0.1 : 0;
  const diskon = currency === "USD"
    ? Math.round(diskonMentah * 100) / 100
    : Math.round(diskonMentah);

  const handlePromo = () => {
    const k = kode.trim().toUpperCase();
    if (k !== "SAVE10" && k !== "HEMAT10") {
      setPromoAktif(false);
      return setPesanPromo({ ok: false, text: t.promoUnknown });
    }
    if (subtotal < PROMO_MIN[currency]) {
      setPromoAktif(false);
      return setPesanPromo({ ok: false, text: t.promoMin });
    }
    setPromoAktif(true);
    setPesanPromo({ ok: true, text: t.promoOk });
  };

  const ongkir = cara === "antar" ? ONGKIR[currency] : 0;
  const total = subtotal - diskon + ongkir;

  const handlePesan = () => {
    const namaBersih = nama.trim().slice(0, 60);
    const kelasBersih = kelas.trim().slice(0, 40);
    if (namaBersih.length < 3) return alert(t.nameMin);
    if (cara === "antar" && kelasBersih.length < 3) return alert(t.classMin);

    const orderItems = items.flatMap((k) => {
      const m = menu.find((x) => x.id === k.id);
      return m ? [{ id: k.id, jumlah: k.jumlah, harga: m.harga[currency] }] : [];
    });
    if (orderItems.length === 0) return;

    let teks = `${t.thanks}, ${namaBersih}!\n`;
    orderItems.forEach((it) => {
      const m = menu.find((x) => x.id === it.id);
      if (m) teks += `${name(m)} x${it.jumlah} = ${money(it.harga * it.jumlah)}\n`;
    });
    teks += `${t.subtotal}: ${money(subtotal)}\n`;
    if (diskon > 0) teks += `${t.discount}: -${money(diskon)}\n`;
    teks += cara === "antar" ? `${t.deliveredTo} ${kelasBersih}: ${money(ongkir)}\n` : `${t.pickedUp}\n`;
    teks += `${t.totalPay}: ${money(total)}`;

    setStruk(teks);

    let riwayat: unknown[] = [];
    try {
      const raw: unknown = JSON.parse(localStorage.getItem("riwayat") || "[]");
      if (Array.isArray(raw)) riwayat = raw;
    } catch {
      riwayat = [];
    }
    riwayat.unshift({
      nama: namaBersih,
      jumlahMenu: items.reduce((a, b) => a + b.jumlah, 0),
      items: orderItems,
      subtotal,
      diskon,
      ongkir,
      cara,
      kelas: cara === "antar" ? kelasBersih : "",
      total,
      currency,
      waktu: new Date().toISOString(),
      detail: teks,
    });
    localStorage.setItem("riwayat", JSON.stringify(riwayat));

    simpan([]);
    setKode("");
    setPromoAktif(false);
    setPesanPromo(null);
  };

  if (keranjang === null) {
    return (
      <div className="mx-auto max-w-6xl animate-pulse" aria-busy="true">
        <div className="h-24 rounded-3xl bg-[#FFFBEB] border-2 border-orange-100" />
        <div className="mt-5 grid lg:grid-cols-[1.2fr_0.8fr] gap-5">
          <div className="h-56 rounded-3xl bg-[#FFFEF7] border-2 border-orange-100" />
          <div className="h-56 rounded-3xl bg-zinc-900" />
        </div>
      </div>
    );
  }

  if (items.length === 0 && !struk) {
    return (
      <div className="mx-auto max-w-xl">
        <div className="overflow-hidden rounded-3xl bg-[#FFFBEB] border-2 border-orange-100 shadow-sm text-center">
          <div className="bg-gradient-to-r from-[#FFC837] to-orange-400 px-6 py-8">
            <p className="text-5xl">🛒</p>
          </div>
          <div className="p-6 md:p-8">
            <h2 className="font-extrabold text-xl text-zinc-900">{t.cartEmpty}</h2>
            <p className="text-sm font-medium text-zinc-600 mt-1">{t.cartEmptyDesc}</p>
            <Link href="/menu" className="mt-6 inline-flex items-center gap-2 rounded-full bg-zinc-900 px-6 py-3 text-sm font-extrabold text-[#FFC837] shadow-lg transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] hover:-translate-y-0.5 active:scale-[0.98]">{t.viewMenu} →</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="inline-flex rounded-full bg-[#FFC837] px-3 py-1 text-xs font-extrabold text-zinc-900">{t.cartBadge}</span>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-zinc-900">{t.cartHead}</h1>
        </div>
        <Link href="/menu" className="rounded-full bg-[#FFFEF7] border-2 border-orange-100 px-4 py-2.5 text-xs font-extrabold text-zinc-800 transition-colors hover:bg-[#FFFBEB]">{t.addMenu}</Link>
      </div>

      <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-5 items-start">
        <div className="space-y-3">
          {struk ? (
            <div className="overflow-hidden rounded-3xl bg-[#DCFCE7] border-2 border-emerald-200 shadow-sm">
              <div className="p-6">
                <div className="grid h-12 w-12 place-items-center rounded-full bg-emerald-400 border-2 border-emerald-500 font-extrabold text-zinc-900 text-xl shadow-md">✓</div>
                <h2 className="mt-3 text-xl font-extrabold text-zinc-900">{t.orderSuccess}</h2>
                <p className="mt-1 text-sm font-medium text-emerald-800">{t.showReceipt}</p>
              </div>
              <div className="px-6 pb-6">
                <pre className="whitespace-pre-line rounded-2xl bg-[#FFFEF7] border-2 border-emerald-200 p-4 text-sm leading-relaxed text-zinc-800 font-mono shadow-sm">{struk}</pre>
                <Link href="/riwayat" className="mt-4 inline-flex items-center gap-2 rounded-full bg-zinc-900 px-5 py-2.5 text-sm font-extrabold text-[#FFC837] shadow-md transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] hover:-translate-y-0.5 active:scale-[0.98]">{t.viewHistory}</Link>
              </div>
            </div>
          ) : (
            items.map((k) => {
              const m = menu.find((x) => x.id === k.id);
              if (!m) return null;
              return (
                <div key={k.id} className="flex items-center justify-between gap-3 rounded-3xl bg-[#FFFEF7] border-2 border-orange-100 p-4 shadow-sm transition duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] hover:-translate-y-0.5 hover:shadow-md">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-orange-400 to-amber-400 text-2xl shadow-md">{m.emoji}</span>
                    <div className="min-w-0">
                      <p className="font-extrabold text-zinc-900 leading-tight truncate">{name(m)}</p>
                      <p className="mt-0.5 text-xs font-bold text-zinc-500">{money(m.harga[currency])} • {t.stock} {m.stok} • {cat(m)}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <div className="flex items-center gap-1 rounded-full bg-[#FFFBEB] border-2 border-orange-100 p-1">
                      <button aria-label="-" disabled={k.jumlah <= 1} onClick={() => simpan(items.map((x) => x.id === k.id ? { ...x, jumlah: x.jumlah - 1 } : x))} className="h-7 w-7 rounded-full bg-[#FFFEF7] border border-orange-100 grid place-items-center font-extrabold text-zinc-900 transition hover:bg-[#FFFBEB] disabled:opacity-35 disabled:cursor-not-allowed">−</button>
                      <span className="w-6 text-center text-sm font-extrabold text-zinc-900 tabular-nums">{k.jumlah}</span>
                      <button aria-label="+" disabled={k.jumlah >= m.stok} onClick={() => simpan(items.map((x) => x.id === k.id ? { ...x, jumlah: x.jumlah + 1 } : x))} className="h-7 w-7 rounded-full bg-zinc-900 grid place-items-center font-extrabold text-[#FFC837] transition disabled:opacity-35 disabled:cursor-not-allowed">+</button>
                    </div>
                    <span className="w-24 text-right text-sm font-extrabold text-zinc-900 tabular-nums">{money(m.harga[currency] * k.jumlah)}</span>
                    <button aria-label={t.delete ?? "Hapus"} onClick={() => simpan(items.filter((x) => x.id !== k.id))} className="grid h-8 w-8 place-items-center rounded-full bg-[#FFE4E6] border border-red-200 text-red-600 font-extrabold text-xs transition-transform duration-300 hover:scale-110 active:scale-95">✕</button>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {!struk && (
          <div className="rounded-3xl bg-zinc-900 p-6 shadow-xl sticky top-24">
            <div className="flex items-center justify-between">
              <h3 className="font-extrabold text-white text-lg">{t.summary}</h3>
              <span className="rounded-full bg-[#FFC837] px-3 py-1 text-xs font-extrabold text-zinc-900 tabular-nums">{items.reduce((a, b) => a + b.jumlah, 0)} {t.item}</span>
            </div>

            <div className="mt-5 rounded-2xl bg-[#FFFBEB] border-2 border-dashed border-amber-300 p-3">
              <p className="text-xs font-extrabold tracking-widest text-zinc-500">{t.promoCode}</p>
              <div className="mt-2 flex gap-2">
                <input value={kode} maxLength={20} onChange={(e) => setKode(e.target.value)} placeholder={lang === "en" ? "SAVE10" : "HEMAT10"} className="flex-1 min-w-0 rounded-full bg-[#FFFEF7] border-2 border-orange-100 px-4 py-2.5 text-sm font-extrabold text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-[#FFC837] uppercase" />
                <button onClick={handlePromo} className="shrink-0 rounded-full bg-[#FFC837] border-2 border-amber-300 px-5 text-sm font-extrabold text-zinc-900 transition-colors hover:bg-[#FFD95E]">{t.apply}</button>
              </div>
              {pesanPromo && <p className={`mt-2 text-xs font-bold px-1 ${pesanPromo.ok ? "text-emerald-700" : "text-red-600"}`}>{pesanPromo.text}</p>}
              {!promoAktif && <p className="mt-2 text-xs font-medium text-zinc-500 px-1">{t.promoHint}</p>}
            </div>

            <div className="mt-4 rounded-full bg-white/10 border border-white/10 p-1 flex">
              <button aria-pressed={cara === "ambil"} onClick={() => setCara("ambil")} className={`flex-1 rounded-full py-2.5 text-sm font-extrabold transition ${cara === "ambil" ? "bg-[#FFC837] text-zinc-900 shadow-md" : "text-white/70 hover:text-white"}`}>{t.pickup}</button>
              <button aria-pressed={cara === "antar"} onClick={() => setCara("antar")} className={`flex-1 rounded-full py-2.5 text-sm font-extrabold transition ${cara === "antar" ? "bg-[#FFC837] text-zinc-900 shadow-md" : "text-white/70 hover:text-white"}`}>{t.delivery}</button>
            </div>
            {cara === "antar" && <input value={kelas} maxLength={40} onChange={(e) => setKelas(e.target.value)} placeholder={t.classPlaceholder} className="mt-3 w-full rounded-2xl bg-[#FFFEF7] border-2 border-orange-100 px-4 py-3 text-sm font-bold text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-[#FFC837]" />}

            <div className="mt-5 space-y-2 text-sm border-t border-white/10 pt-4 tabular-nums">
              <div className="flex justify-between font-medium text-white/70"><span>{t.subtotal}</span><span className="font-bold text-white">{money(subtotal)}</span></div>
              {diskon > 0 && <div className="flex justify-between font-bold text-emerald-300"><span>{t.discount}</span><span>-{money(diskon)}</span></div>}
              {cara === "antar" && <div className="flex justify-between font-medium text-white/70"><span>{t.deliveryFee}</span><span className="font-bold text-white">{money(ongkir)}</span></div>}
              <div className="flex justify-between font-extrabold text-lg text-white pt-2"><span>{t.total}</span><span className="text-[#FFC837]">{money(total)}</span></div>
            </div>

            <input value={nama} maxLength={60} onChange={(e) => setNama(e.target.value)} placeholder={t.namePlaceholder} className="mt-5 w-full rounded-2xl bg-[#FFFEF7] border-2 border-orange-100 px-4 py-3 text-sm font-bold text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-[#FFC837]" />
            <button onClick={handlePesan} className="mt-3 w-full rounded-full bg-[#FFC837] border-2 border-amber-300 py-3.5 text-sm font-extrabold text-zinc-900 shadow-lg transition duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-[#FFD95E] hover:-translate-y-0.5 active:scale-[0.99]">
              {t.orderNow.replace(" →", "")} • {money(total)}
            </button>
            <p className="mt-3 text-center text-xs font-medium text-white/40">{t.payAtCanteen}</p>
          </div>
        )}
      </div>
    </div>
  );
}