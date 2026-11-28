// Harga pangan nasional DompetKeluarga — PIHPS Bank Indonesia.
// Semua angka di bawah ini terverifikasi 29 Nov 2026 dari PIHPS Nasional
// (Bank Indonesia), tanggal data 28 Nov 2026, dan dicek silang dengan dua
// artikel koncodewe.com yang sama-sama mengutip PIHPS dan konsisten satu
// sama lain untuk semua komoditas. Dipisah ke berkas sendiri supaya data.js
// tidak perlu ditulis ulang saat acuan harga bertambah, seperti pola UMP
// di extra-data.js. PIHPS 29 Nov belum terbit saat build (29 Nov hari
// Minggu), jadi 28 Nov adalah data terbaru — jangan pakai angka Bapanas
// (panel harga konsumen, sumber berbeda, angka berbeda).
//
// Catatan: harga-harga ini adalah harga acuan NASIONAL. Lima baris lama
// di halaman Harga (beras medium Rp14.670/kg dkk, dari BPS) adalah harga
// beli nyata rumah tangga contoh — 10 kg beras Rp146.700 — yang dekat
// dengan PIHPS Bawah II Rp14.850/kg, jadi tidak ada yang bertentangan
// dan baris lama tidak diubah.

export const pihpsDate = '28 Nov 2026';

export const pihpsSource = 'PIHPS Nasional (Bank Indonesia) — Harga pangan, 28 Nov 2026';

export const pihpsPrices = [
  { item: 'Beras Medium I', price: 'Rp16.750 / kg' },
  { item: 'Telur ayam ras', price: 'Rp28.950 / kg' },
  { item: 'Daging ayam ras', price: 'Rp38.200 / kg' },
  { item: 'Gula pasir lokal', price: 'Rp19.750 / kg' },
  { item: 'Minyak goreng curah', price: 'Rp20.250 / liter' },
  { item: 'Bawang merah', price: 'Rp39.150 / kg' },
  { item: 'Bawang putih', price: 'Rp38.300 / kg' },
  { item: 'Cabai merah besar', price: 'Rp63.200 / kg' },
];

// Cadangan bila tabel perlu 9–10 baris (harga yang sama-sama muncul di
// kedua sumber silang): gula pasir premium Rp20.750/kg, minyak goreng
// kemasan bermerk 1 Rp24.400/liter, cabai rawit merah Rp89.600/kg.
export const pihpsExtra = [
  { item: 'Gula pasir premium', price: 'Rp20.750 / kg' },
  { item: 'Minyak goreng kemasan bermerk', price: 'Rp24.400 / liter' },
  { item: 'Cabai rawit merah', price: 'Rp89.600 / kg' },
];

// Harga dalam rupiah per satuan, dipakai alat Keranjang belanja mingguan
// (app/basket.js) supaya total belanja dihitung dari angka yang sama
// dengan tabel di atas — satu sumber kebenaran, bukan dua salinan angka.
export const pihpsNumeric = [
  { id: 'beras', item: 'Beras Medium I', unit: 'kg', price: 16750 },
  { id: 'telur', item: 'Telur ayam ras', unit: 'kg', price: 28950 },
  { id: 'ayam', item: 'Daging ayam ras', unit: 'kg', price: 38200 },
  { id: 'gula', item: 'Gula pasir lokal', unit: 'kg', price: 19750 },
  { id: 'minyak', item: 'Minyak goreng curah', unit: 'liter', price: 20250 },
  { id: 'bawang-merah', item: 'Bawang merah', unit: 'kg', price: 39150 },
  { id: 'bawang-putih', item: 'Bawang putih', unit: 'kg', price: 38300 },
  { id: 'cabai', item: 'Cabai merah besar', unit: 'kg', price: 63200 },
];
