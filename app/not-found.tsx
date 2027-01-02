import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl mt-4">
      <div className="overflow-hidden rounded-3xl bg-[#FFFBEB] border-2 border-orange-100 shadow-sm text-center">
        <div className="relative bg-gradient-to-br from-[#FFC837] to-orange-400 px-6 py-8">
          <div className="absolute -left-6 -top-6 h-24 w-24 rounded-full bg-white/20" />
          <div className="absolute -right-4 -bottom-6 h-28 w-28 rounded-full bg-[#FFFBEB]/40" />
          <div className="relative">
            <div className="-rotate-3">
              <div className="mx-auto grid h-20 w-20 place-items-center rounded-3xl bg-[#FFFEF7] border-2 border-orange-100 text-4xl shadow-xl animate-float">🍽</div>
            </div>
            <h1 className="mt-4 text-6xl md:text-7xl font-black tracking-tight text-zinc-900 leading-none">404</h1>
            <span className="mt-2 inline-flex rounded-full bg-zinc-900 px-3.5 py-1.5 text-xs font-extrabold tracking-widest text-[#FFC837]">HALAMAN TIDAK DITEMUKAN</span>
          </div>
        </div>

        <div className="p-6 md:p-8">
          <p className="text-base font-extrabold text-zinc-900 leading-relaxed">
            Yah, halaman yang kamu cari gak ada. 😅
          </p>
          <p className="mt-1 text-sm font-medium text-zinc-500">
            Mungkin salah ketik atau menunya udah habis.
          </p>

          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full bg-zinc-900 px-6 py-3 text-sm font-extrabold text-[#FFC837] shadow-lg transition duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] hover:-translate-y-0.5 hover:bg-zinc-800 active:scale-[0.98]"
            >
              ← Kembali ke Beranda
            </Link>
            <Link
              href="/menu"
              className="inline-flex items-center gap-2 rounded-full bg-[#FFFEF7] border-2 border-orange-100 px-6 py-3 text-sm font-extrabold text-zinc-800 transition duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-[#FFFBEB] hover:-translate-y-0.5 active:scale-[0.98]"
            >
              Lihat Menu →
            </Link>
            <Link
              href="/keranjang"
              className="inline-flex items-center gap-2 rounded-full bg-[#FFFEF7] border-2 border-orange-100 px-6 py-3 text-sm font-extrabold text-zinc-800 transition duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-[#FFFBEB] hover:-translate-y-0.5 active:scale-[0.98]"
            >
              🛒 Keranjang
            </Link>
          </div>

          <div className="mt-6 flex items-center justify-center gap-2 text-xs font-extrabold tracking-wider text-zinc-400">
            <span className="h-px w-6 bg-orange-200" />
            KANTINKU • 404
            <span className="h-px w-6 bg-orange-200" />
          </div>
        </div>
      </div>
    </div>
  );
}