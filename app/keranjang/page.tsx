"use client";
import { useState, useEffect } from "react";
import { menu, PROMO_MIN, ONGKIR } from "@/data/menu";
import { useLang } from "@/components/LanguageProvider";
import Link from "next/link";

type Keranjang = { id: number; jumlah: number };

const WARNA_KARTU = [
  { bg: "bg-[#FFFEF7]", border: "border-orange-100" },
  { bg: "bg-[#FEF3C7]", border: "border-amber-100" },
  { bg: "bg-[#F5F3FF]", border: "border-violet-100" },
];

export default function KeranjangPage() {
  const { t, lang, currency, name, cat, money } = useLang();
  const [keranjang, setKeranjang] = useState<Keranjang[]>([]);
  const [kode, setKode] = useState("");
  const [promoAktif, setPromoAktif] = useState(false);
  const [pesanPromo, setPesanPromo] = useState("");
  const [cara, setCara] = useState<"ambil" | "antar">("ambil");
  const [nama, setNama] = useState("");
  const [kelas, setKelas] = useState("");
  const [struk, setStruk] = useState("");

  useEffect(() => {
    setKeranjang(JSON.parse(localStorage.getItem("keranjang") || "[]"));
  }, []);

  const simpan = (baru: Keranjang[]) => {
    localStorage.setItem("keranjang", JSON.stringify(baru));
    setKeranjang(baru);
    window.dispatchEvent(new Event("keranjang-berubah"));
  };

  const subtotal = keranjang.reduce((s, k) => {
    const m = menu.find((x) => x.id === k.id);
    return s + (m ? m.harga[currency] * k.jumlah : 0);
  }, 0);

  // Diskon DIHITUNG dari subtotal + mata uang aktif, bukan disimpan sebagai angka.
  const diskonMentah = promoAktif && subtotal >= PROMO_MIN[currency] ? subtotal * 0.1 : 0;
  const diskon = currency === "USD"
    ? Math.round(diskonMentah * 100) / 100
    : Math.round(diskonMentah);

  const handlePromo = () => {
    const k = kode.trim().toUpperCase();
    if (k !== "SAVE10" && k !== "HEMAT10") {
      setPromoAktif(false);
      return setPesanPromo(t.promoUnknown);
    }
    if (subtotal < PROMO_MIN[currency]) {
      setPromoAktif(false);
      return setPesanPromo(t.promoMin);
    }
    setPromoAktif(true);
    setPesanPromo(t.promoOk);
  };

  const ongkir = cara === "antar" ? ONGKIR[currency] : 0;
  const total = subtotal - diskon + ongkir;

  const handlePesan = () => {
    if (nama.trim().length < 3) return alert(t.nameMin);
    if (cara === "antar" && kelas.trim().length < 3) return alert(t.classMin);

    const items = keranjang.map((k) => {
      const m = menu.find((x) => x.id === k.id)!;
      return { id: k.id, jumlah: k.jumlah, harga: m.harga[currency] };
    });

    let teks = `${t.thanks}, ${nama}!\n`;
    items.forEach((it) => {
      const m = menu.find((x) => x.id === it.id)!;
      teks += `${name(m)} x${it.jumlah} = ${money(it.harga * it.jumlah)}\n`;
    });
    teks += `${t.subtotal}: ${money(subtotal)}\n`;
    if (diskon > 0) teks += `${t.discount}: -${money(diskon)}\n`;
    teks += cara === "antar" ? `${t.deliveredTo} ${kelas}: ${money(ongkir)}\n` : `${t.pickedUp}\n`;
    teks += `${t.totalPay}: ${money(total)}`;

    setStruk(teks);

    // Simpan DATA, bukan cuma teks. Teks tetap disimpan buat cadangan.
    const riwayat = JSON.parse(localStorage.getItem("riwayat") || "[]");
    riwayat.unshift({
      nama,
      jumlahMenu: keranjang.reduce((a, b) => a + b.jumlah, 0),
      items,
      subtotal,
      diskon,
      ongkir,
      cara,
      kelas: cara === "antar" ? kelas : "",
      total,
      currency,
      waktu: new Date().toISOString(),
      detail: teks,
    });
    localStorage.setItem("riwayat", JSON.stringify(riwayat));

    simpan([]);
    setKode("");
    setPromoAktif(false);
    setPesanPromo("");
  };

  if (keranjang.length === 0 && !struk) {
    return (
      <div className="mx-auto max-w-xl">
        <div className="overflow-hidden rounded- bg-[#FFFBEB] border-2 border-orange-100 shadow-sm text-center">
          <div className="bg-gradient-to-r from-[#FFC837] via-amber-300 to-orange-300 px-6 py-8">
            <p className="text-5xl">🛒</p>
          </div>
          <div className="p-6 md:p-8">
            <h2 className="font-black text-xl text-zinc-900">{t.cartEmpty}</h2>
            <p className="text-sm font-medium text-zinc-600 mt-1">{t.cartEmptyDesc}</p>
            <Link href="/menu" className="mt-6 inline-flex items-center gap-2 rounded-full bg-zinc-900 px-6 py-3 text-sm font-black text-[#FFC837] shadow-lg hover:-translate-y-0.5 transition">{t.viewMenu} →</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="inline-flex rounded-full bg-[#FFC837] px-3 py-1 text- font-black text-zinc-900">{t.cartBadge}</span>
          <h1 className="mt-2 text-3xl font-black tracking-tight text-zinc-900">{t.cartHead}</h1>
        </div>
        <Link href="/menu" className="rounded-full bg-[#FFFEF7] border-2 border-orange-100 px-4 py-2.5 text-xs font-black text-zinc-800 hover:bg-[#FFFBEB] transition">{t.addMenu}</Link>
      </div>

      <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-5 items-start">
        <div className="space-y-3">
          {struk ? (
            <div className="overflow-hidden rounded- bg-[#DCFCE7] border-2 border-emerald-200 shadow-sm">
              <div className="p-6">
                <div className="grid h-12 w-12 place-items-center rounded-full bg-emerald-400 border-2 border-emerald-500 font-black text-zinc-900 text-xl shadow-md">✓</div>
                <h2 className="mt-3 text-xl font-black text-zinc-900">{t.orderSuccess}</h2>
                <p className="mt-1 text-sm font-medium text-emerald-800">{t.showReceipt}</p>
              </div>
              <div className="px-6 pb-6">
                <pre className="whitespace-pre-line rounded-2xl bg-[#FFFEF7] border-2 border-emerald-200 p-4 text-sm leading-relaxed text-zinc-800 font-mono shadow-sm">{struk}</pre>
                <Link href="/riwayat" className="mt-4 inline-flex items-center gap-2 rounded-full bg-zinc-900 px-5 py-2.5 text-sm font-black text-[#FFC837] shadow-md hover:-translate-y-0.5 transition">{t.viewHistory}</Link>
              </div>
            </div>
          ) : (
            keranjang.map((k, idx) => {
              const m = menu.find((x) => x.id === k.id)!;
              const w = WARNA_KARTU[idx % WARNA_KARTU.length];
              return (
                <div key={k.id} className={`flex items-center justify-between gap-3 rounded- ${w.bg} border-2 ${w.border} p-4 shadow-sm hover:-translate-y-0.5 hover:shadow-md transition`}>
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-orange-400 to-amber-400 text-2xl shadow-md">{m.emoji}</span>
                    <div className="min-w-0">
                      <p className="font-black text-zinc-900 leading-tight truncate">{name(m)}</p>
                      <p className="mt-0.5 text-xs font-bold text-zinc-500">{money(m.harga[currency])} • {t.stock} {m.stok} • {cat(m)}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <div className="flex items-center gap-1 rounded-full bg-[#FFFBEB] border-2 border-orange-100 p-1">
                      <button onClick={() => { if (k.jumlah > 1) simpan(keranjang.map(x => x.id === k.id ? { ...x, jumlah: x.jumlah - 1 } : x)); }} className="h-7 w-7 rounded-full bg-[#FFFEF7] border border-orange-100 grid place-items-center font-black text-zinc-900 hover:bg-[#FFFBEB]">−</button>
                      <span className="w-6 text-center text-sm font-black text-zinc-900">{k.jumlah}</span>
                      <button onClick={() => { if (k.jumlah < m.stok) simpan(keranjang.map(x => x.id === k.id ? { ...x, jumlah: x.jumlah + 1 } : x)); }} className="h-7 w-7 rounded-full bg-zinc-900 grid place-items-center font-black text-[#FFC837]">+</button>
                    </div>
                    <span className="w-24 text-right text-sm font-black text-zinc-900">{money(m.harga[currency] * k.jumlah)}</span>
                    <button onClick={() => simpan(keranjang.filter(x => x.id !== k.id))} className="grid h-8 w-8 place-items-center rounded-full bg-[#FFE4E6] border border-red-200 text-red-600 font-black text-xs hover:scale-110 transition">✕</button>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {!struk && (
          <div className="rounded- bg-zinc-900 p-6 shadow-xl sticky top-24">
            <div className="flex items-center justify-between">
              <h3 className="font-black text-white text-lg">{t.summary}</h3>
              <span className="rounded-full bg-[#FFC837] px-3 py-1 text- font-black text-zinc-900">{keranjang.reduce((a, b) => a + b.jumlah, 0)} {t.item}</span>
            </div>

            <div className="mt-5 rounded-2xl bg-[#FFFBEB] border-2 border-dashed border-amber-300 p-3">
              <p className="text- font-black tracking-widest text-zinc-500">{t.promoCode}</p>
              <div className="mt-2 flex gap-2">
                <input value={kode} onChange={e => setKode(e.target.value)} placeholder={lang === "en" ? "SAVE10" : "HEMAT10"} className="flex-1 min-w-0 rounded-full bg-[#FFFEF7] border-2 border-orange-100 px-4 py-2.5 text-sm font-black text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-[#FFC837] uppercase" />
                <button onClick={handlePromo} className="shrink-0 rounded-full bg-[#FFC837] border-2 border-amber-300 px-5 text-sm font-black text-zinc-900 hover:bg-[#FFD95E] transition">{t.apply}</button>
              </div>
              {pesanPromo && <p className={`mt-2 text-xs font-bold px-1 ${pesanPromo === t.promoOk ? "text-emerald-700" : "text-red-600"}`}>{pesanPromo}</p>}
              {!promoAktif && <p className="mt-2 text- font-medium text-zinc-500 px-1">{t.promoHint}</p>}
            </div>

            <div className="mt-4 rounded-full bg-white/10 border border-white/10 p-1 flex">
              <button onClick={() => setCara("ambil")} className={`flex-1 rounded-full py-2.5 text-sm font-black transition ${cara === "ambil" ? "bg-[#FFC837] text-zinc-900 shadow-md" : "text-white/70 hover:text-white"}`}>{t.pickup}</button>
              <button onClick={() => setCara("antar")} className={`flex-1 rounded-full py-2.5 text-sm font-black transition ${cara === "antar" ? "bg-[#FFC837] text-zinc-900 shadow-md" : "text-white/70 hover:text-white"}`}>{t.delivery}</button>
            </div>
            {cara === "antar" && <input value={kelas} onChange={e => setKelas(e.target.value)} placeholder={t.classPlaceholder} className="mt-3 w-full rounded-2xl bg-[#FFFEF7] border-2 border-orange-100 px-4 py-3 text-sm font-bold text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-[#FFC837]" />}

            <div className="mt-5 space-y-2 text-sm border-t border-white/10 pt-4">
              <div className="flex justify-between font-medium text-white/70"><span>{t.subtotal}</span><span className="font-bold text-white">{money(subtotal)}</span></div>
              {diskon > 0 && <div className="flex justify-between font-bold text-emerald-300"><span>{t.discount}</span><span>-{money(diskon)}</span></div>}
              {cara === "antar" && <div className="flex justify-between font-medium text-white/70"><span>{t.deliveryFee}</span><span className="font-bold text-white">{money(ongkir)}</span></div>}
              <div className="flex justify-between font-black text-lg text-white pt-2"><span>{t.total}</span><span className="text-[#FFC837]">{money(total)}</span></div>
            </div>

            <input value={nama} onChange={e => setNama(e.target.value)} placeholder={t.namePlaceholder} className="mt-5 w-full rounded-2xl bg-[#FFFEF7] border-2 border-orange-100 px-4 py-3 text-sm font-bold text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-[#FFC837]" />
            <button onClick={handlePesan} className="mt-3 w-full rounded-full bg-[#FFC837] border-2 border-amber-300 py-3.5 text-sm font-black text-zinc-900 shadow-lg hover:bg-[#FFD95E] hover:-translate-y-0.5 transition-all">
              {t.orderNow.replace(" →", "")} • {money(total)}
            </button>
            <p className="mt-3 text-center text- font-medium text-white/40">{t.payAtCanteen}</p>
          </div>
        )}
      </div>
    </div>
  );
}