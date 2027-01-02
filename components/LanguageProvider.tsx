"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { Lang, Currency, Menu } from "@/data/menu";

const dict = {
  id: {
    brand: "KantinKu", tagline: "PESAN • BAYAR • GAS!",
    home: "🏠 Beranda", menu: "🍽 Menu", favorites: "❤ Favorit", cart: "🛒 Keranjang", orders: "🧾 Pesanan",
    openToday: "BUKA HARI INI • 07.00 - 21.00 WIB",
    hero1: "Lapar?", hero2a: "Pesan di", hero2b: "aja.",
    heroDesc: "Gak perlu ngantri panjang. Pilih menu favoritmu, cek stok real-time, dan pesanan langsung siap diambil. Cepat, hangat, dan enak.",
    viewMenu: "Lihat Menu", checkOrders: "🧾 Cek Pesanan",
    socialProof: "menu siap dipesan hari ini", sold: "terjual", fresh: "Seger banget!", bestSeller: "🔥 LARIS!",
    fast: "Cepat & Tanpa Antri", fastDesc: "Pesan dari HP, tinggal ambil.",
    realtime: "Stok Real-time", realtimeDesc: "Yang habis langsung ketahuan.",
    promoTitle: "Promo HEMAT10", promoDesc: "Diskon 10% min. Rp 20.000",
    promoToday: "🎟 PROMO HARI INI", promoHead: "Pakai kode HEMAT10, hemat 10%!",
    promoSub: "Min. belanja Rp 20.000 • Berlaku di keranjang.", orderNow: "Pesan Sekarang →",
    ctaHead: "Udah milih? Cek keranjangmu 🛒", ctaSub: "Pastikan pesananmu bener sebelum checkout.", viewCart: "Lihat Keranjang",
    footer: "🍽 KantinKu • Pesan • Bayar • Gas!", openHours: "● Buka 07.00 - 21.00 WIB",
    catalog: "Katalog Menu", search: "Cari menu enak... 🍔",
    sortDefault: "✨ Urutan awal", sortCheap: "💸 Harga termurah", sortExpensive: "💰 Harga termahal", sortName: "🔤 Nama A-Z",
    category: "KATEGORI:", all: "✨ Semua", items: "menu",
    notFoundMenu: "Menu tidak ditemukan.", notFoundMenuDesc: "Coba kata kunci lain, atau reset filternya.", reset: "↺ Reset Filter",
    makanan: "🍔 Makanan", minuman: "🥤 Minuman", camilan: "🍟 Camilan",
    makananPlain: "Makanan", minumanPlain: "Minuman", camilanPlain: "Camilan",
    soldOut: "HABIS", left: "SISA", soldOutDesc: "Stok habis, cek menu lain yuk",
    hurry: "Cepetan, tinggal", portionsLeft: "porsi!", stock: "Stok", ready: "Siap disajikan",
    addCart: "+ Keranjang", soldOutBtn: "Habis",
    allMenu: "← Semua Menu", stockLabel: "STOK", unitPrice: "HARGA SATUAN", total: "Total", portions: "porsi",
    setOrder: "ATUR PESANAN", favorite: "♡ Favorit", favorited: "♥ Favorit",
    added: "Ditambahkan ke keranjang ✓", minQty: "Jumlah minimal 1",
    notEnough: "Stok gak cukup. Sisa", inCartAlready: "di keranjang udah ada",
    tips: "💡 Tips jajan hemat:", tipsDesc: "di keranjang buat diskon 10% min. 20k", useCode: "Pakai kode",
    keepShopping: "Lanjut Belanja", cartArrow: "Keranjang →",
    soldOutHead: "lagi habis", backMenu: "← Balik ke Menu",
    favBadge: "♥ FAVORIT KAMU", favHead: "Favorit Kamu", favSub: "Menu-menu yang paling sering kamu kangenin.",
    favEmpty: "Belum ada favorit", favEmptyDesc: "Tap hati di detail menu buat simpan", findFood: "Cari Menu Enak",
    favNew: "Cari favorit baru? 😋", favNewDesc: "Masih banyak menu enak yang belum kamu simpan.", findMenu: "Cari Menu →",
    cartBadge: "🛒 KERANJANG", cartHead: "Keranjang Kamu", addMenu: "+ Tambah Menu →",
    cartEmpty: "Keranjang masih kosong", cartEmptyDesc: "Yuk isi dulu sebelum lapar",
    summary: "Ringkasan Pesanan", item: "item", promoCode: "🎟 KODE PROMO", apply: "Pakai",
    promoOk: "Mantap! Promo HEMAT10 diskon 10% kepakai", promoUnknown: "Kode promo tidak dikenal.",
    promoMin: "Butuh belanja minimal Rp 20.000 buat HEMAT10",
    promoGone: "Promo HEMAT10 gak berlaku lagi, belanja di bawah Rp 20.000",
    promoHint: "Coba HEMAT10 — diskon 10% min. Rp 20.000",
    pickup: "🏃 Ambil Sendiri", delivery: "🛵 Diantar +2k", classPlaceholder: "Tulis kelas lo, contoh: XII RPL 2",
    subtotal: "Subtotal", discount: "Diskon HEMAT10", deliveryFee: "Ongkir",
    namePlaceholder: "Nama pemesan (min 3 huruf)", payAtCanteen: "Bayar di kantin • Struk otomatis masuk riwayat",
    nameMin: "Nama pemesan minimal 3 huruf", classMin: "Kelas wajib minimal 3 karakter",
    thanks: "Terima kasih", pickedUp: "Diambil sendiri di kantin", deliveredTo: "Ongkir antar ke kelas",
    totalPay: "Total bayar", orderSuccess: "Pesanan Berhasil! 🎉",
    showReceipt: "Tunjukin struk ini ke penjaga kantin ya.", viewHistory: "Lihat di riwayat →",
    ordersBadge: "🧾 RIWAYAT PESANAN", ordersHead: "Riwayat Pesanan", ordersCount: "pesanan", orderSingular: "pesanan",
    clearHistory: "🗑 Hapus Riwayat", confirmClear: "Yakin hapus semua riwayat?",
    ordersEmpty: "Belum ada pesanan", ordersEmptyDesc: "Pesanan lo bakal muncul di sini",
    orderDetail: "DETAIL PESANAN", hungryAgain: "Laper lagi? 🍔",
    hungryAgainDesc: "Pesan lagi, pake kode HEMAT10 hemat 10%.", orderAgain: "Pesan Lagi →",
    notFoundBadge: "HALAMAN TIDAK DITEMUKAN",
    notFoundDesc: "Yah, halaman yang kamu cari gak ada. 😅",
    notFoundSub: "Mungkin salah ketik atau menunya udah habis.",
    backHome: "← Kembali ke Beranda",
  },
  en: {
    brand: "CanteenKu", tagline: "ORDER • PAY • GO!",
    home: "🏠 Home", menu: "🍽 Menu", favorites: "❤ Favorites", cart: "🛒 Cart", orders: "🧾 Orders",
    openToday: "OPEN TODAY • 7 AM - 9 PM",
    hero1: "Hungry?", hero2a: "Order on", hero2b: "instead.",
    heroDesc: "Skip the long queue. Pick your favorites, check real-time stock, and your order is ready to pick up. Fast, warm, and tasty.",
    viewMenu: "View Menu", checkOrders: "🧾 My Orders",
    socialProof: "menu items ready today", sold: "sold", fresh: "So refreshing!", bestSeller: "🔥 BEST SELLER!",
    fast: "Fast, No Queue", fastDesc: "Order from your phone, just pick it up.",
    realtime: "Real-time Stock", realtimeDesc: "Sold out items are marked instantly.",
    promoTitle: "SAVE10 Promo", promoDesc: "10% off, min. spend $2.00",
    promoToday: "🎟 TODAY'S PROMO", promoHead: "Use code SAVE10, save 10%!",
    promoSub: "Min. spend $2.00 • Applied in your cart.", orderNow: "Order Now →",
    ctaHead: "Done choosing? Check your cart 🛒", ctaSub: "Make sure your order is right before checkout.", viewCart: "View Cart",
    footer: "🍽 CanteenKu • Order • Pay • Go!", openHours: "● Open 7 AM - 9 PM",
    catalog: "Menu Catalog", search: "Search tasty food... 🍔",
    sortDefault: "✨ Default order", sortCheap: "💸 Lowest price", sortExpensive: "💰 Highest price", sortName: "🔤 Name A-Z",
    category: "CATEGORY:", all: "✨ All", items: "items",
    notFoundMenu: "No menu found.", notFoundMenuDesc: "Try another keyword, or reset the filter.", reset: "↺ Reset Filter",
    makanan: "🍔 Food", minuman: "🥤 Drinks", camilan: "🍟 Snacks",
    makananPlain: "Food", minumanPlain: "Drinks", camilanPlain: "Snacks",
    soldOut: "SOLD OUT", left: "LEFT", soldOutDesc: "Out of stock, check other items",
    hurry: "Hurry, only", portionsLeft: "portions left!", stock: "Stock", ready: "Ready to serve",
    addCart: "+ Cart", soldOutBtn: "Sold Out",
    allMenu: "← All Menu", stockLabel: "STOCK", unitPrice: "UNIT PRICE", total: "Total", portions: "portions",
    setOrder: "SET YOUR ORDER", favorite: "♡ Favorite", favorited: "♥ Favorite",
    added: "Added to cart ✓", minQty: "Minimum quantity is 1",
    notEnough: "Not enough stock. Only", inCartAlready: "left, already in cart:",
    tips: "💡 Money-saving tip:", tipsDesc: "in your cart for 10% off, min. spend $2.00", useCode: "Use code",
    keepShopping: "Keep Shopping", cartArrow: "Cart →",
    soldOutHead: "is sold out", backMenu: "← Back to Menu",
    favBadge: "♥ YOUR FAVORITES", favHead: "Your Favorites", favSub: "The dishes you keep craving.",
    favEmpty: "No favorites yet", favEmptyDesc: "Tap the heart on a menu item to save it", findFood: "Find Tasty Food",
    favNew: "Looking for a new favorite? 😋", favNewDesc: "Plenty of tasty items you have not saved yet.", findMenu: "Find Menu →",
    cartBadge: "🛒 CART", cartHead: "Your Cart", addMenu: "+ Add Menu →",
    cartEmpty: "Your cart is empty", cartEmptyDesc: "Fill it up before you get hungry",
    summary: "Order Summary", item: "items", promoCode: "🎟 PROMO CODE", apply: "Apply",
    promoOk: "Nice! SAVE10 promo applied, 10% off", promoUnknown: "Promo code not recognized.",
    promoMin: "You need a minimum spend of $2.00 for SAVE10",
    promoGone: "SAVE10 no longer applies, spend is below $2.00",
    promoHint: "Try SAVE10 — 10% off, min. spend $2.00",
    pickup: "🏃 Pick Up", delivery: "🛵 Delivery +$0.20", classPlaceholder: "Your class / room, e.g. Room 12",
    subtotal: "Subtotal", discount: "SAVE10 Discount", deliveryFee: "Delivery fee",
    namePlaceholder: "Your name (min. 3 characters)", payAtCanteen: "Pay at the canteen • Receipt saved to orders",
    nameMin: "Name must be at least 3 characters", classMin: "Class / room is required, min. 3 characters",
    thanks: "Thank you", pickedUp: "Picked up at the canteen", deliveredTo: "Delivery to",
    totalPay: "Total to pay", orderSuccess: "Order Successful! 🎉",
    showReceipt: "Show this receipt at the canteen counter.", viewHistory: "View in orders →",
    ordersBadge: "🧾 ORDER HISTORY", ordersHead: "Order History", ordersCount: "orders", orderSingular: "order",
    clearHistory: "🗑 Clear History", confirmClear: "Clear all order history?",
    ordersEmpty: "No orders yet", ordersEmptyDesc: "Your orders will show up here",
    orderDetail: "ORDER DETAILS", hungryAgain: "Hungry again? 🍔",
    hungryAgainDesc: "Order again, use SAVE10 to save 10%.", orderAgain: "Order Again →",
    notFoundBadge: "PAGE NOT FOUND",
    notFoundDesc: "Oops, this page does not exist. 😅",
    notFoundSub: "Maybe a typo, or the item is sold out.",
    backHome: "← Back to Home",
  },
} as const;

type Dict = typeof dict.id;

type Ctx = {
  lang: Lang; setLang: (l: Lang) => void;
  currency: Currency; setCurrency: (c: Currency) => void;
  t: Dict;
  name: (m: Menu) => string;
  desc: (m: Menu) => string;
  cat: (m: Menu) => string;
  money: (n: number) => string;
  price: (m: Menu) => string;
  formatDate: (iso: string) => string;
};

const LanguageContext = createContext<Ctx | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("id");
  const [currency, setCurrencyState] = useState<Currency>("IDR");

  useEffect(() => {
    try {
      const l = localStorage.getItem("kantinku-lang");
      const c = localStorage.getItem("kantinku-currency");
      if (l === "id" || l === "en") setLangState(l);
      if (c === "IDR" || c === "USD") setCurrencyState(c);
    } catch {
      // localStorage bisa diblokir browser, pakai default saja.
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setCurrency = useCallback((c: Currency) => {
    setCurrencyState(c);
    try { localStorage.setItem("kantinku-currency", c); } catch {}
  }, []);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    try { localStorage.setItem("kantinku-lang", l); } catch {}
    setCurrency(l === "en" ? "USD" : "IDR");
  }, [setCurrency]);

  const value = useMemo<Ctx>(() => {
    const t = dict[lang] as Dict;
    const money = (n: number) =>
      new Intl.NumberFormat(lang === "en" ? "en-US" : "id-ID", {
        style: "currency", currency,
        minimumFractionDigits: currency === "USD" ? 2 : 0,
        maximumFractionDigits: currency === "USD" ? 2 : 0,
      }).format(Number.isFinite(n) ? n : 0);

    const catLabel: Record<Menu["kategori"], string> = {
      makanan: t.makananPlain,
      minuman: t.minumanPlain,
      camilan: t.camilanPlain,
    };

    return {
      lang, setLang,
      currency, setCurrency,
      t,
      name: (m) => m.nama[lang],
      desc: (m) => m.deskripsi[lang],
      cat: (m) => catLabel[m.kategori] ?? m.kategori,
      money,
      price: (m) => money(m.harga[currency]),
      formatDate: (iso) => {
        if (!iso) return "";
        let d = new Date(iso);
        if (isNaN(d.getTime())) {
          const m = iso.match(/(\d{1,2})\/(\d{1,2})\/(\d{4})[,\s]+(\d{1,2})[.:](\d{2})/);
          if (m) d = new Date(+m[3], +m[2] - 1, +m[1], +m[4], +m[5]);
        }
        if (isNaN(d.getTime())) return iso;
        return new Intl.DateTimeFormat(lang === "en" ? "en-US" : "id-ID", {
          day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit",
        }).format(d);
      },
    };
  }, [lang, currency, setLang, setCurrency]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLang() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLang must be used inside LanguageProvider");
  return ctx;
}