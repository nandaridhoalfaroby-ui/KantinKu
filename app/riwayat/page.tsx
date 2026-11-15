"use client";
import { useEffect, useState } from "react";
import { rupiah } from "@/data/menu";
import Link from "next/link";

type R = { nama: string; jumlahMenu: number; total: number; waktu: string; detail: string };

const WARNA_KARTU = [
  { bg: "bg-[#FFFEF7]", border: "border-orange-100", nomor: "bg-gradient-to-br from-orange-400 to-amber-400" },
  { bg: "bg-[#FEF3C7]", border: "border-amber-100", nomor: "bg-gradient-to-br from-amber-400 to-yellow-400" },
  { bg: "bg-[#F5F3FF]", border: "border-violet-100", nomor: "bg-gradient-to-br from-violet-400 to-purple-500" },
];

export default function RiwayatPage(){
  const [list, setList] = useState<R[]>([]);

  useEffect(()=> {
    setList(JSON.parse(localStorage.getItem("riwayat") || "[]"))
  }, []);

  const hapusRiwayat = () => {
    if (confirm("Yakin hapus semua riwayat?")) {
      localStorage.removeItem("riwayat");
      setList([]);
    }
  };

  if (list.length === 0) {
    return (
      <div className="mx-auto max-w-xl">
        <div className="overflow-hidden rounded- bg-[#FFFBEB] border-2 border-orange-100 shadow-sm text-center">
          <div className="bg-gradient-to-r from-[#FFC837] via-amber-300 to-orange-300 px-6 py-8">
            <p className="text-5xl">🧾</p>
          </div>
          <div className="p-6 md:p-8">
            <h2 className="font-black text-xl text-zinc-900">Belum ada pesanan</h2>
            <p className="text-sm font-medium text-zinc-600 mt-1">Pesanan lo bakal muncul di sini</p>
            <Link href="/menu" className="mt-6 inline-flex items-center gap-2 rounded-full bg-zinc-900 px-6 py-3 text-sm font-black text-[#FFC837] shadow-lg hover:-translate-y-0.5 hover:bg-zinc-800 transition-all">
              Pesan Sekarang
              <span className="grid h-5 w-5 place-items-center rounded-full bg-[#FFC837] text- text-zinc-900">→</span>
            </Link>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-3">
          <Link href="/menu" className="rounded- bg-[#FFFEF7] border-2 border-orange-100 p-4 text-center hover:-translate-y-1 transition"><p className="text-2xl">🍔</p><p className="mt-1 text-xs font-black text-zinc-900">Menu</p></Link>
          <Link href="/keranjang" className="rounded- bg-[#FEF3C7] border-2 border-amber-100 p-4 text-center hover:-translate-y-1 transition"><p className="text-2xl">🛒</p><p className="mt-1 text-xs font-black text-zinc-900">Keranjang</p></Link>
          <Link href="/favorit" className="rounded- bg-[#F5F3FF] border-2 border-violet-100 p-4 text-center hover:-translate-y-1 transition"><p className="text-2xl">❤️</p><p className="mt-1 text-xs font-black text-zinc-900">Favorit</p></Link>
        </div>
      </div>
    );
  }

  const totalBelanja = list.reduce((a,b)=>a+b.total,0);

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      {/* HEADER GRADIENT */}
      <div className="relative overflow-hidden rounded- bg-zinc-900 p-6 md:p-7 shadow-xl">
        <div className="absolute -right-8 -top-10 h-32 w-32 rounded-full bg-[#FFC837]/20" />
        <div className="absolute -left-6 -bottom-8 h-28 w-28 rounded-full bg-orange-400/20" />
        <div className="relative flex flex-wrap justify-between items-center gap-4">
          <div>
            <span className="inline-flex rounded-full bg-[#FFC837] px-3 py-1 text- font-black text-zinc-900">🧾 RIWAYAT PESANAN</span>
            <h1 className="mt-2 text-2xl md:text-3xl font-black tracking-tight text-white leading-tight">Riwayat Pesanan</h1>
            <p className="mt-1 text-sm font-medium text-white/60">
              <span className="font-black text-[#FFC837]">{list.length} pesanan</span> • Total <span className="font-black text-white">{rupiah(totalBelanja)}</span>
            </p>
          </div>
          <button
            onClick={hapusRiwayat}
            className="rounded-full bg-[#FFE4E6] border-2 border-red-200 px-4 py-2.5 text-xs font-black text-red-700 hover:bg-red-100 hover:-translate-y-0.5 transition shadow-md"
          >
            🗑️ Hapus Riwayat
          </button>
        </div>
      </div>

      {/* LIST */}
      <div className="space-y-3">
        {list.map((r,i)=>{
          const w = WARNA_KARTU[i % WARNA_KARTU.length];
          return (
            <div key={i} className={`rounded- ${w.bg} border-2 ${w.border} p-4 md:p-5 shadow-sm hover:-translate-y-0.5 hover:shadow-md transition`}>
              <div className="flex items-center justify-between gap-3 flex-wrap">
                <div className="flex items-center gap-3">
                  <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-2xl ${w.nomor} text-lg text-white shadow-md`}>🧾</span>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text- font-black text-zinc-900 leading-tight">{r.nama}</span>
                      <span className="inline-flex items-center rounded-full bg-[#FFFBEB] border border-orange-100 px-2.5 py-0.5 text- font-black text-zinc-700">
                        #{String(i+1).padStart(2, "0")}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs font-bold text-zinc-500">🕒 {r.waktu} • {r.jumlahMenu} menu</p>
                  </div>
                </div>
                <span className="rounded-full bg-[#FFC837] border-2 border-amber-300 px-3.5 py-1.5 text-sm font-black text-zinc-900 shadow-sm">
                  {rupiah(r.total)}
                </span>
              </div>

              <div className="mt-4 rounded-2xl bg-[#FFFBEB] border-2 border-dashed border-orange-200 p-3.5">
                <p className="text- font-black tracking-widest text-zinc-400">DETAIL PESANAN</p>
                <pre className="mt-1.5 whitespace-pre-line text- leading-relaxed font-mono font-bold text-zinc-800">
                  {r.detail}
                </pre>
              </div>
            </div>
          );
        })}
      </div>

      {/* BANNER BAWAH */}
      <Link href="/menu" className="flex items-center justify-between rounded- bg-zinc-900 p-5 shadow-lg hover:-translate-y-0.5 transition group">
        <div>
          <p className="font-black text-white">Laper lagi? 🍔</p>
          <p className="mt-0.5 text-sm font-medium text-white/60">Pesan lagi, pake kode HEMAT10 hemat 10%.</p>
        </div>
        <span className="shrink-0 rounded-full bg-[#FFC837] px-4 py-2.5 text-sm font-black text-zinc-900 group-hover:bg-[#FFD95E]">Pesan Lagi →</span>
      </Link>
    </div>
  );
}