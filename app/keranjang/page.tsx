"use client";
import { useState, useEffect } from "react";
import { menu, rupiah } from "@/data/menu";
import Link from "next/link";

type Keranjang = { id: number; jumlah: number };
type RiwayatBaru = {
  nama: string;
  jumlahMenu: number;
  total: number;
  waktu: string;
  detail: string;
};

const EMOJI_KATEGORI: Record<string, string> = {
  Makanan: "🍔",
  Minuman: "🥤",
  Camilan: "🍟",
};

const WARNA_KARTU = [
  { bg: "bg-[#FFFEF7]", border: "border-orange-100" },
  { bg: "bg-[#FEF3C7]", border: "border-amber-100" },
  { bg: "bg-[#F5F3FF]", border: "border-violet-100" },
];

export default function KeranjangPage() {
  const [keranjang, setKeranjang] = useState<Keranjang[]>([]);
  const [kode, setKode] = useState("");
  const [diskon, setDiskon] = useState(0);
  const [pesanPromo, setPesanPromo] = useState("");
  const [cara, setCara] = useState<"ambil" | "antar">("ambil");
  const [nama, setNama] = useState("");
  const [kelas, setKelas] = useState("");
  const [struk, setStruk] = useState("");

  const load = () => setKeranjang(JSON.parse(localStorage.getItem("keranjang") || "[]"));
  useEffect(() => { load(); }, []);

  const simpan = (baru: Keranjang[]) => {
    localStorage.setItem("keranjang", JSON.stringify(baru));
    setKeranjang(baru);
    window.dispatchEvent(new Event("keranjang-berubah"));
  };

  const subtotal = keranjang.reduce((s, k) => {
    const m = menu.find((x) => x.id === k.id);
    return s + (m ? m.harga * k.jumlah : 0);
  }, 0);

  useEffect(() => {
    if (diskon > 0 && subtotal < 20000) {
      setDiskon(0);
      setPesanPromo("Promo HEMAT10 gak berlaku lagi, belanja di bawah Rp 20.000");
    }
  }, [subtotal, diskon]);

  const handlePromo = () => {
    if (kode.toLowerCase() !== "hemat10") return setPesanPromo("Kode promo tidak dikenal.");
    if (subtotal < 20000) return setPesanPromo("Butuh belanja minimal Rp 20.000 buat HEMAT10");
    const d = Math.round(subtotal * 0.1);
    setDiskon(d);
    setPesanPromo("Mantap! Promo HEMAT10 diskon 10% kepakai");
  };

  const ongkir = cara === "antar" ? 2000 : 0;
  const total = subtotal - diskon + ongkir;

  const handlePesan = () => {
    if (nama.trim().length < 3) return alert("Nama pemesan minimal 3 huruf");
    if (cara === "antar" && kelas.trim().length < 3) return alert("Kelas wajib minimal 3 karakter");

    let teks = `Terima kasih, ${nama}!\n`;
    keranjang.forEach((k) => {
      const m = menu.find((x) => x.id === k.id)!;
      teks += `${m.nama} x${k.jumlah} = ${rupiah(m.harga * k.jumlah)}\n`;
    });
    teks += `Subtotal: ${rupiah(subtotal)}\n`;
    if (diskon > 0) teks += `Diskon: -${rupiah(diskon)}\n`;
    teks += cara === "antar" ? `Ongkir antar ke kelas ${kelas}: ${rupiah(ongkir)}\n` : `Diambil sendiri di kantin\n`;
    teks += `Total bayar: ${rupiah(total)}`;

    setStruk(teks);

    const riwayat: RiwayatBaru[] = JSON.parse(localStorage.getItem("riwayat") || "[]");
    riwayat.unshift({
      nama,
      jumlahMenu: keranjang.reduce((a, b) => a + b.jumlah, 0),
      total,
      waktu: new Date().toLocaleString("id-ID"),
      detail: teks,
    });
    localStorage.setItem("riwayat", JSON.stringify(riwayat));

    simpan([]);
    setKode(""); setDiskon(0);
  };

  if (keranjang.length === 0 && !struk) {
    return (
      <div className="mx-auto max-w-xl">
        <div className="overflow-hidden rounded- bg-[#FFFBEB] border-2 border-orange-100 shadow-sm text-center">
          <div className="bg-gradient-to-r from-[#FFC837] via-amber-300 to-orange-300 px-6 py-8">
            <p className="text-5xl">🛒</p>
          </div>
          <div className="p-6 md:p-8">
            <h2 className="font-black text-xl text-zinc-900">Keranjang masih kosong</h2>
            <p className="text-sm font-medium text-zinc-600 mt-1">Yuk isi dulu sebelum lapar</p>
            <Link href="/menu" className="mt-6 inline-flex items-center gap-2 rounded-full bg-zinc-900 px-6 py-3 text-sm font-black text-[#FFC837] shadow-lg hover:-translate-y-0.5 transition">Lihat Menu →</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl space-y-5">
      {/* HEADER */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="inline-flex rounded-full bg-[#FFC837] px-3 py-1 text- font-black text-zinc-900">🛒 KERANJANG</span>
          <h1 className="mt-2 text-3xl font-black tracking-tight text-zinc-900">Keranjang Kamu</h1>
        </div>
        <Link href="/menu" className="rounded-full bg-[#FFFEF7] border-2 border-orange-100 px-4 py-2.5 text-xs font-black text-zinc-800 hover:bg-[#FFFBEB] transition">+ Tambah Menu →</Link>
      </div>

      <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-5 items-start">
        <div className="space-y-3">
          {struk ? (
            <div className="overflow-hidden rounded- bg-[#DCFCE7] border-2 border-emerald-200 shadow-sm">
              <div className="p-6">
                <div className="grid h-12 w-12 place-items-center rounded-full bg-emerald-400 border-2 border-emerald-500 font-black text-zinc-900 text-xl shadow-md">✓</div>
                <h2 className="mt-3 text-xl font-black text-zinc-900">Pesanan Berhasil! 🎉</h2>
                <p className="mt-1 text-sm font-medium text-emerald-800">Tunjukin struk ini ke penjaga kantin ya.</p>
              </div>
              <div className="px-6 pb-6">
                <pre className="whitespace-pre-line rounded-2xl bg-[#FFFEF7] border-2 border-emerald-200 p-4 text-sm leading-relaxed text-zinc-800 font-mono shadow-sm">{struk}</pre>
                <Link href="/riwayat" className="mt-4 inline-flex items-center gap-2 rounded-full bg-zinc-900 px-5 py-2.5 text-sm font-black text-[#FFC837] shadow-md hover:-translate-y-0.5 transition">Lihat di riwayat →</Link>
              </div>
            </div>
          ) : (
            keranjang.map((k, idx) => {
              const m = menu.find((x) => x.id === k.id)!;
              const w = WARNA_KARTU[idx % WARNA_KARTU.length];
              return (
                <div key={k.id} className={`flex items-center justify-between gap-3 rounded- ${w.bg} border-2 ${w.border} p-4 shadow-sm hover:-translate-y-0.5 hover:shadow-md transition`}>
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-orange-400 to-amber-400 text-2xl shadow-md">{EMOJI_KATEGORI[m.kategori] ?? "🍽️"}</span>
                    <div className="min-w-0">
                      <p className="font-black text-zinc-900 leading-tight truncate">{m.nama}</p>
                      <p className="mt-0.5 text-xs font-bold text-zinc-500">{rupiah(m.harga)} • Stok {m.stok} • {m.kategori}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <div className="flex items-center gap-1 rounded-full bg-[#FFFBEB] border-2 border-orange-100 p-1">
                      <button onClick={() => { if (k.jumlah > 1) simpan(keranjang.map(x => x.id === k.id ? { ...x, jumlah: x.jumlah - 1 } : x)) }} className="h-7 w-7 rounded-full bg-[#FFFEF7] border border-orange-100 grid place-items-center font-black text-zinc-900 hover:bg-[#FFFBEB]">−</button>
                      <span className="w-6 text-center text-sm font-black text-zinc-900">{k.jumlah}</span>
                      <button onClick={() => { if (k.jumlah < m.stok) simpan(keranjang.map(x => x.id === k.id ? { ...x, jumlah: x.jumlah + 1 } : x)) }} className="h-7 w-7 rounded-full bg-zinc-900 grid place-items-center font-black text-[#FFC837]">+</button>
                    </div>
                    <span className="w-24 text-right text-sm font-black text-zinc-900">{rupiah(m.harga * k.jumlah)}</span>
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
              <h3 className="font-black text-white text-lg">Ringkasan Pesanan</h3>
              <span className="rounded-full bg-[#FFC837] px-3 py-1 text- font-black text-zinc-900">{keranjang.reduce((a,b)=>a+b.jumlah,0)} item</span>
            </div>

            {/* PROMO */}
            <div className="mt-5 rounded-2xl bg-[#FFFBEB] border-2 border-dashed border-amber-300 p-3">
              <p className="text- font-black tracking-widest text-zinc-500">🎟️ KODE PROMO</p>
              <div className="mt-2 flex gap-2">
                <input value={kode} onChange={e=>setKode(e.target.value)} placeholder="HEMAT10" className="flex-1 min-w-0 rounded-full bg-[#FFFEF7] border-2 border-orange-100 px-4 py-2.5 text-sm font-black text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-[#FFC837] uppercase"/>
                <button onClick={handlePromo} className="shrink-0 rounded-full bg-[#FFC837] border-2 border-amber-300 px-5 text-sm font-black text-zinc-900 hover:bg-[#FFD95E] transition">Pakai</button>
              </div>
              {pesanPromo && <p className={`mt-2 text-xs font-bold px-1 ${pesanPromo.includes("Mantap") ? "text-emerald-700" : "text-red-600"}`}>{pesanPromo}</p>}
              {diskon === 0 && <p className="mt-2 text- font-medium text-zinc-500 px-1">Coba HEMAT10 — diskon 10% min. Rp 20.000</p>}
            </div>

            {/* CARA AMBIL */}
            <div className="mt-4 rounded-full bg-white/10 border border-white/10 p-1 flex">
              <button onClick={()=>setCara("ambil")} className={`flex-1 rounded-full py-2.5 text-sm font-black transition ${cara==="ambil" ? "bg-[#FFC837] text-zinc-900 shadow-md" : "text-white/70 hover:text-white"}`}>🏃 Ambil Sendiri</button>
              <button onClick={()=>setCara("antar")} className={`flex-1 rounded-full py-2.5 text-sm font-black transition ${cara==="antar" ? "bg-[#FFC837] text-zinc-900 shadow-md" : "text-white/70 hover:text-white"}`}>🛵 Diantar +2k</button>
            </div>
            {cara==="antar" && <input value={kelas} onChange={e=>setKelas(e.target.value)} placeholder="Tulis kelas lo, contoh: XII RPL 2" className="mt-3 w-full rounded-2xl bg-[#FFFEF7] border-2 border-orange-100 px-4 py-3 text-sm font-bold text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-[#FFC837]"/>}

            {/* TOTAL */}
            <div className="mt-5 space-y-2 text-sm border-t border-white/10 pt-4">
              <div className="flex justify-between font-medium text-white/70"><span>Subtotal</span><span className="font-bold text-white">{rupiah(subtotal)}</span></div>
              {diskon>0 && <div className="flex justify-between font-bold text-emerald-300"><span>Diskon HEMAT10</span><span>-{rupiah(diskon)}</span></div>}
              {cara==="antar" && <div className="flex justify-between font-medium text-white/70"><span>Ongkir</span><span className="font-bold text-white">{rupiah(ongkir)}</span></div>}
              <div className="flex justify-between font-black text-lg text-white pt-2"><span>Total</span><span className="text-[#FFC837]">{rupiah(total)}</span></div>
            </div>

            <input value={nama} onChange={e=>setNama(e.target.value)} placeholder="Nama pemesan (min 3 huruf)" className="mt-5 w-full rounded-2xl bg-[#FFFEF7] border-2 border-orange-100 px-4 py-3 text-sm font-bold text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-[#FFC837]"/>
            <button onClick={handlePesan} className="mt-3 w-full rounded-full bg-[#FFC837] border-2 border-amber-300 py-3.5 text-sm font-black text-zinc-900 shadow-lg hover:bg-[#FFD95E] hover:-translate-y-0.5 transition-all">
              Pesan Sekarang • {rupiah(total)}
            </button>
            <p className="mt-3 text-center text- font-medium text-white/40">Bayar di kantin • Struk otomatis masuk riwayat</p>
          </div>
        )}
      </div>
    </div>
  );
}