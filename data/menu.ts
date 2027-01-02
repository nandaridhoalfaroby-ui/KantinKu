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

export const menu: readonly Menu[] = [
  // Makanan
  { id: 1, nama: { id: "Nasi Goreng Spesial", en: "Special Fried Rice" }, deskripsi: { id: "Nasi goreng bumbu spesial pakai telur dan ayam suwir, pedasnya bisa request.", en: "Signature fried rice with egg and shredded chicken, spice level on request." }, kategori: "makanan", harga: { IDR: 12000, USD: 1.2 }, stok: 15, emoji: "🍛" },
  { id: 2, nama: { id: "Mie Ayam", en: "Chicken Noodles" }, deskripsi: { id: "Mie kenyal dengan ayam kecap gurih manis dan kuah kaldu hangat.", en: "Springy noodles with sweet soy chicken and warm savory broth." }, kategori: "makanan", harga: { IDR: 10000, USD: 1 }, stok: 8, emoji: "🍜" },
  { id: 7, nama: { id: "Nasi Ayam Geprek", en: "Smashed Fried Chicken Rice" }, deskripsi: { id: "Ayam goreng digeprek sambal bawang, level pedasnya jangan sok kuat.", en: "Fried chicken smashed with garlic chili, pick your spice level wisely." }, kategori: "makanan", harga: { IDR: 13000, USD: 1.3 }, stok: 12, emoji: "🍗" },
  { id: 8, nama: { id: "Bakso Sapi", en: "Beef Meatball Soup" }, deskripsi: { id: "Bakso sapi kenyal, mie, bihun, dan kuah kaldu yang gurihnya nendang.", en: "Springy beef meatballs with noodles, vermicelli, and rich savory broth." }, kategori: "makanan", harga: { IDR: 10000, USD: 1 }, stok: 18, emoji: "🍲" },
  { id: 9, nama: { id: "Soto Ayam", en: "Chicken Soto Soup" }, deskripsi: { id: "Kuah kuning hangat, suwiran ayam, soun, dan koya. Enak pas hujan.", en: "Warm turmeric broth, shredded chicken, glass noodles, and koya. Best on rainy days." }, kategori: "makanan", harga: { IDR: 11000, USD: 1.1 }, stok: 9, emoji: "🥣" },
  { id: 10, nama: { id: "Nasi Telur Balado", en: "Balado Egg Rice" }, deskripsi: { id: "Telur balado pedas manis plus nasi hangat. Menu penyelamat akhir bulan.", en: "Sweet spicy balado egg over warm rice. The end-of-month lifesaver." }, kategori: "makanan", harga: { IDR: 9000, USD: 0.9 }, stok: 14, emoji: "🍳" },
  { id: 11, nama: { id: "Bubur Ayam", en: "Chicken Congee" }, deskripsi: { id: "Bubur lembut, ayam suwir, cakwe, dan kerupuk. Sarapan paling aman.", en: "Soft congee, shredded chicken, fried dough, and crackers. The safest breakfast." }, kategori: "makanan", harga: { IDR: 8000, USD: 0.8 }, stok: 6, emoji: "🍚" },
  { id: 12, nama: { id: "Mie Goreng Telur", en: "Egg Fried Noodles" }, deskripsi: { id: "Mie goreng dimasak dadakan pakai telur dan sayur, wangi wok-nya kerasa.", en: "Noodles stir-fried to order with egg and veggies, proper wok aroma." }, kategori: "makanan", harga: { IDR: 9000, USD: 0.9 }, stok: 20, emoji: "🍝" },

  // Minuman
  { id: 3, nama: { id: "Es Teh Manis", en: "Sweet Iced Tea" }, deskripsi: { id: "Teh melati manis disajikan dingin, pelepas dahaga paling aman.", en: "Sweet jasmine tea served ice cold, the safest thirst quencher." }, kategori: "minuman", harga: { IDR: 3000, USD: 0.3 }, stok: 40, emoji: "🥤" },
  { id: 4, nama: { id: "Jus Alpukat", en: "Avocado Juice" }, deskripsi: { id: "Alpukat segar diblender kental dengan susu, creamy dan ngenyangin.", en: "Fresh avocado blended thick with milk, creamy and filling." }, kategori: "minuman", harga: { IDR: 8000, USD: 0.8 }, stok: 0, emoji: "🥑" },
  { id: 13, nama: { id: "Es Jeruk", en: "Iced Orange Juice" }, deskripsi: { id: "Jeruk peras asli, manis asamnya seimbang, esnya nggak pelit.", en: "Fresh-squeezed orange, balanced sweet and tart, generous with the ice." }, kategori: "minuman", harga: { IDR: 5000, USD: 0.5 }, stok: 25, emoji: "🍊" },
  { id: 14, nama: { id: "Susu Cokelat Dingin", en: "Iced Chocolate Milk" }, deskripsi: { id: "Susu cokelat kental dingin, favorit habis olahraga.", en: "Thick iced chocolate milk, the post-sports favorite." }, kategori: "minuman", harga: { IDR: 6000, USD: 0.6 }, stok: 16, emoji: "🍫" },
  { id: 15, nama: { id: "Air Mineral", en: "Mineral Water" }, deskripsi: { id: "Air mineral dingin 600 ml. Yang paling jujur di kantin.", en: "Chilled 600 ml mineral water. The most honest thing in the canteen." }, kategori: "minuman", harga: { IDR: 3000, USD: 0.3 }, stok: 50, emoji: "💧" },
  { id: 16, nama: { id: "Jus Mangga", en: "Mango Juice" }, deskripsi: { id: "Mangga matang diblender halus, manisnya dari buahnya sendiri.", en: "Ripe mango blended smooth, sweet from the fruit itself." }, kategori: "minuman", harga: { IDR: 8000, USD: 0.8 }, stok: 2, emoji: "🥭" },
  { id: 17, nama: { id: "Teh Hangat", en: "Hot Tea" }, deskripsi: { id: "Teh melati hangat, gula bisa diatur. Teman gorengan paling setia.", en: "Warm jasmine tea, sugar to taste. The fritter's most loyal friend." }, kategori: "minuman", harga: { IDR: 3000, USD: 0.3 }, stok: 30, emoji: "🍵" },
  { id: 18, nama: { id: "Es Kopi Susu", en: "Iced Milk Coffee" }, deskripsi: { id: "Kopi susu gula aren, nggak terlalu pahit, buat yang begadang ngerjain tugas.", en: "Palm sugar milk coffee, not too bitter, for late-night homework sessions." }, kategori: "minuman", harga: { IDR: 7000, USD: 0.7 }, stok: 11, emoji: "🧋" },

  // Camilan
  { id: 5, nama: { id: "Pisang Goreng", en: "Fried Banana" }, deskripsi: { id: "Pisang matang digoreng tepung renyah, manisnya alami dari pisangnya.", en: "Ripe banana in crispy batter, naturally sweet from the fruit." }, kategori: "camilan", harga: { IDR: 5000, USD: 0.5 }, stok: 20, emoji: "🍌" },
  { id: 6, nama: { id: "Risol Mayo", en: "Mayo Rissole" }, deskripsi: { id: "Risol isi telur dan mayo creamy, kulitnya garing di luar lembut di dalam.", en: "Rissole filled with egg and creamy mayo, crispy outside, soft inside." }, kategori: "camilan", harga: { IDR: 4000, USD: 0.4 }, stok: 3, emoji: "🌯" },
  { id: 19, nama: { id: "Kentang Goreng", en: "French Fries" }, deskripsi: { id: "Kentang goreng renyah tabur bumbu balado atau keju, pilih sendiri.", en: "Crispy fries with balado or cheese seasoning, your pick." }, kategori: "camilan", harga: { IDR: 7000, USD: 0.7 }, stok: 17, emoji: "🍟" },
  { id: 20, nama: { id: "Sosis Bakar", en: "Grilled Sausage" }, deskripsi: { id: "Sosis dibakar oles saus dan mayo, dibelah biar bumbunya masuk.", en: "Grilled sausage brushed with sauce and mayo, split so the flavor gets in." }, kategori: "camilan", harga: { IDR: 5000, USD: 0.5 }, stok: 13, emoji: "🌭" },
  { id: 21, nama: { id: "Bakwan Sayur", en: "Vegetable Fritters" }, deskripsi: { id: "Bakwan sayur garing pinggirnya, paling enak dicocol sambal kacang.", en: "Vegetable fritters with crispy edges, best dipped in peanut sauce." }, kategori: "camilan", harga: { IDR: 2000, USD: 0.2 }, stok: 35, emoji: "🧆" },
  { id: 22, nama: { id: "Donat Gula", en: "Sugar Donut" }, deskripsi: { id: "Donat empuk tabur gula halus, manisnya nggak lebay.", en: "Soft donut dusted with powdered sugar, sweet but not overdone." }, kategori: "camilan", harga: { IDR: 3500, USD: 0.35 }, stok: 10, emoji: "🍩" },
  { id: 23, nama: { id: "Puding Cokelat", en: "Chocolate Pudding" }, deskripsi: { id: "Puding cokelat dingin siram vla susu, penutup yang sopan.", en: "Chilled chocolate pudding with milk custard, a polite way to finish." }, kategori: "camilan", harga: { IDR: 4000, USD: 0.4 }, stok: 7, emoji: "🍮" },
  { id: 24, nama: { id: "Roti Bakar Cokelat", en: "Chocolate Toast" }, deskripsi: { id: "Roti bakar isi cokelat lumer dan meses, pinggirnya garing.", en: "Toasted bread with melted chocolate and sprinkles, crispy edges." }, kategori: "camilan", harga: { IDR: 6000, USD: 0.6 }, stok: 0, emoji: "🍞" },
];

export const PROMO_MIN: Record<Currency, number> = { IDR: 20000, USD: 2 };
export const ONGKIR: Record<Currency, number> = { IDR: 2000, USD: 0.2 };
export const PROMO_RATE = 0.1;
export const PROMO_CODES: Record<Lang, string> = { id: "HEMAT10", en: "SAVE10" };