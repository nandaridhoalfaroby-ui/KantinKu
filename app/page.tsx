import Link from "next/link";

export default function Home(){
  return (
    <div className="space-y-6">
      {/* HERO */}
      <div className="relative overflow-hidden rounded- bg-gradient-to-br from-[#FFFBEB] via-[#FEF3C7] to-[#FDE68A] border-2 border-orange-100 px-6 py-10 md:px-10 md:py-14 shadow-sm">
        {/* hiasan */}
        <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-orange-300/40 blur-3xl" />
        <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-amber-300/40 blur-3xl" />

        <div className="relative flex flex-wrap items-center gap-8">
          <div className="flex-1 min-w- max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#FFFEF7] border-2 border-orange-100 px-3.5 py-1.5 text- font-black tracking-wider text-zinc-600 shadow-sm">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500"></span>
              BUKA HARI INI • 07.00 - 21.00 WIB
            </div>

            <h1 className="mt-5 text-4xl md:text-6xl font-black tracking-tight leading-[0.95] text-zinc-900">
              Lapar?
              <br />
              Pesan di <span className="bg-zinc-900 text-[#FFC837] px-3 rounded-2xl inline-block mt-1 rotate-[-1deg]">KantinKu</span> aja.
            </h1>

            <p className="mt-4 max-w-xl text- md:text-lg leading-relaxed font-medium text-zinc-600">
              Gak perlu ngantri panjang. Pilih menu favoritmu, cek stok real-time,
              dan pesanan langsung siap diambil. Cepat, hangat, dan enak.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/menu"
                className="inline-flex items-center gap-2 justify-center rounded-full bg-zinc-900 px-7 py-3.5 text-sm font-black text-[#FFC837] shadow-lg hover:bg-zinc-800 hover:-translate-y-0.5 transition-all"
              >
                Lihat Menu
                <span className="grid h-5 w-5 place-items-center rounded-full bg-[#FFC837] text- text-zinc-900">→</span>
              </Link>
              <Link
                href="/riwayat"
                className="inline-flex items-center gap-2 justify-center rounded-full bg-[#FFFEF7] border-2 border-orange-100 px-7 py-3.5 text-sm font-black text-zinc-800 hover:bg-[#FFFBEB] hover:-translate-y-0.5 transition-all shadow-sm"
              >
                🧾 Cek Pesanan
              </Link>
            </div>

            {/* social proof */}
            <div className="mt-8 flex items-center gap-3">
              <div className="flex -space-x-2">
                <div className="grid h-8 w-8 place-items-center rounded-full bg-orange-400 border-2 border-[#FFFBEB] text-">😋</div>
                <div className="grid h-8 w-8 place-items-center rounded-full bg-zinc-800 border-2 border-[#FFFBEB] text-">🍔</div>
                <div className="grid h-8 w-8 place-items-center rounded-full bg-amber-300 border-2 border-[#FFFBEB] text-">🥤</div>
              </div>
              <p className="text-xs font-medium text-zinc-500">
                <span className="font-black text-zinc-900">200+</span> mahasiswa jajan hari ini • ⭐ 4.9/5
              </p>
            </div>
          </div>

          {/* KARTU MENU MELAYANG - kanan hero */}
          <div className="relative hidden md:block w- shrink-0">
            <div className="rounded- bg-[#FFFEF7] border-2 border-orange-100 p-4 shadow-xl rotate-2">
              <div className="flex items-center gap-3">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-orange-400 to-amber-400 text-2xl shadow-md">🍔</span>
                <div className="flex-1">
                  <p className="font-black text-zinc-900 text-sm">Nasi Goreng Spesial</p>
                  <p className="text-xs font-bold text-zinc-500">⭐ 4.9 • 120+ terjual</p>
                </div>
                <span className="rounded-full bg-[#FFC837] px-2.5 py-1 text- font-black text-zinc-900">Rp 15rb</span>
              </div>
            </div>
            <div className="mt-3 ml-6 rounded- bg-zinc-900 p-4 shadow-xl -rotate-1">
              <div className="flex items-center gap-3">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-sky-400 to-teal-400 text-2xl">🥤</span>
                <div className="flex-1">
                  <p className="font-black text-white text-sm">Es Teh Jumbo</p>
                  <p className="text-xs font-bold text-white/60">Seger banget!</p>
                </div>
                <span className="rounded-full bg-[#FFC837] px-2.5 py-1 text- font-black text-zinc-900">Rp 5rb</span>
              </div>
            </div>
            <span className="absolute -top-3 -right-2 rotate-6 rounded-full bg-red-500 px-3 py-1.5 text- font-black text-white shadow-lg">🔥 LARIS!</span>
          </div>
        </div>
      </div>

      {/* FITUR WARNA-WARNI */}
      <div className="grid sm:grid-cols-3 gap-4">
        <Link href="/menu" className="rounded- bg-[#FFFEF7] border-2 border-orange-100 p-5 hover:-translate-y-1 hover:shadow-lg transition">
          <span className="inline-grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-orange-400 to-amber-400 text-2xl text-white shadow-md">⚡</span>
          <p className="mt-3 font-black text-zinc-900">Cepat & Tanpa Antri</p>
          <p className="mt-1 text-sm font-medium text-zinc-500">Pesan dari HP, tinggal ambil.</p>
        </Link>
        <Link href="/menu" className="rounded- bg-[#EFF6FF] border-2 border-sky-100 p-5 hover:-translate-y-1 hover:shadow-lg transition">
          <span className="inline-grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-sky-400 to-indigo-400 text-2xl text-white shadow-md">📦</span>
          <p className="mt-3 font-black text-zinc-900">Stok Real-time</p>
          <p className="mt-1 text-sm font-medium text-zinc-500">Yang habis langsung ketahuan.</p>
        </Link>
        <Link href="/keranjang" className="rounded- bg-[#F5F3FF] border-2 border-violet-100 p-5 hover:-translate-y-1 hover:shadow-lg transition">
          <span className="inline-grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-violet-400 to-purple-500 text-2xl text-white shadow-md">🎟️</span>
          <p className="mt-3 font-black text-zinc-900">Promo HEMAT10</p>
          <p className="mt-1 text-sm font-medium text-zinc-500">Diskon 10% min. Rp 20.000</p>
        </Link>
      </div>

      {/* BANNER PROMO */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded- bg-zinc-900 p-6 md:p-7 shadow-xl">
        <div>
          <p className="text- font-black tracking-widest text-[#FFC837]">🎟️ PROMO HARI INI</p>
          <h2 className="mt-1 text-xl font-black text-white">Pakai kode HEMAT10, hemat 10%!</h2>
          <p className="mt-1 text-sm font-medium text-white/60">Min. belanja Rp 20.000 • Berlaku di keranjang.</p>
        </div>
        <Link href="/menu" className="inline-flex items-center gap-2 rounded-full bg-[#FFC837] px-6 py-3 text-sm font-black text-zinc-900 hover:bg-[#FFD95E] hover:-translate-y-0.5 transition">Pesan Sekarang →</Link>
      </div>
    </div>
  )
}