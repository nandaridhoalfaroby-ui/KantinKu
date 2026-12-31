export type Lang = "id" | "en";
export type Currency = "IDR" | "USD";
export type KategoriKey = "makanan" | "minuman" | "camilan";

export type Menu = {
  id: number;
  nama: Record<Lang, string>;
  deskripsi: Record<Lang, string>;
  kategori: KategoriKey;
  harga: Record<Currency, number>;
  stok: number;
  emoji: string;
};

export const menu: Menu[] = [
  { id: 1, nama: { id: "Nasi Goreng Spesial", en: "Special Fried Rice" }, deskripsi: { id: "Nasi goreng bumbu spesial pakai telur dan ayam suwir, pedasnya bisa request.", en: "Signature fried rice with egg and shredded chicken, spice level on request." }, kategori: "makanan", harga: { IDR: 12000, USD: 1.2 }, stok: 15, emoji: "🍛" },
  { id: 2, nama: { id: "Mie Ayam", en: "Chicken Noodles" }, deskripsi: { id: "Mie kenyal dengan ayam kecap gurih manis dan kuah kaldu hangat.", en: "Springy noodles with sweet soy chicken and warm savory broth." }, kategori: "makanan", harga: { IDR: 10000, USD: 1 }, stok: 8, emoji: "🍜" },
  { id: 3, nama: { id: "Es Teh Manis", en: "Sweet Iced Tea" }, deskripsi: { id: "Teh melati manis disajikan dingin, pelepas dahaga paling aman.", en: "Sweet jasmine tea served ice cold, the safest thirst quencher." }, kategori: "minuman", harga: { IDR: 3000, USD: 0.3 }, stok: 40, emoji: "🥤" },
  { id: 4, nama: { id: "Jus Alpukat", en: "Avocado Juice" }, deskripsi: { id: "Alpukat segar diblender kental dengan susu, creamy dan ngenyangin.", en: "Fresh avocado blended thick with milk, creamy and filling." }, kategori: "minuman", harga: { IDR: 8000, USD: 0.8 }, stok: 0, emoji: "🥑" },
  { id: 5, nama: { id: "Pisang Goreng", en: "Fried Banana" }, deskripsi: { id: "Pisang matang digoreng tepung renyah, manisnya alami dari pisangnya.", en: "Ripe banana in crispy batter, naturally sweet from the fruit." }, kategori: "camilan", harga: { IDR: 5000, USD: 0.5 }, stok: 20, emoji: "🍌" },
  { id: 6, nama: { id: "Risol Mayo", en: "Mayo Rissole" }, deskripsi: { id: "Risol isi telur dan mayo creamy, kulitnya garing di luar lembut di dalam.", en: "Rissole filled with egg and creamy mayo, crispy outside, soft inside." }, kategori: "camilan", harga: { IDR: 4000, USD: 0.4 }, stok: 3, emoji: "🌯" },
];

export const PROMO_MIN: Record<Currency, number> = { IDR: 20000, USD: 2 };
export const ONGKIR: Record<Currency, number> = { IDR: 2000, USD: 0.2 };