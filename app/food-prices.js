// Harga pangan nasional DompetKeluarga — PIHPS Bank Indonesia.
// Semua angka di bawah ini terverifikasi 28 Nov 2026 dari PIHPS Nasional
// (Bank Indonesia), tanggal data 27 Nov 2026 pukul 08.11 WIB, dan dicek
// silang dengan tiga sumber yang sama-sama mengutip PIHPS (mediakompeten,
// iNews, cwibc) — ketiganya konsisten untuk semua komoditas. Dipisah ke
// berkas sendiri supaya data.js tidak perlu ditulis ulang saat acuan
// harga bertambah, seperti pola UMP di extra-data.js.
//
// Catatan: harga-harga ini adalah harga acuan NASIONAL. Lima baris lama
// di halaman Harga (beras medium Rp14.670/kg dkk, dari BPS) adalah harga
// beli nyata rumah tangga contoh — 10 kg beras Rp146.700 — yang dekat
// dengan PIHPS Bawah II Rp14.800/kg, jadi tidak ada yang bertentangan
// dan baris lama tidak diubah.

export const pihpsDate = '27 Nov 2026';

export const pihpsSource = 'PIHPS Nasional (Bank Indonesia) — Harga pangan, 27 Nov 2026';

export const pihpsPrices = [
  { item: 'Beras Medium I', price: 'Rp16.700 / kg' },
  { item: 'Telur ayam ras', price: 'Rp28.950 / kg' },
  { item: 'Daging ayam ras', price: 'Rp38.300 / kg' },
  { item: 'Gula pasir lokal', price: 'Rp19.650 / kg' },
  { item: 'Minyak goreng curah', price: 'Rp20.200 / liter' },
  { item: 'Bawang merah', price: 'Rp39.300 / kg' },
  { item: 'Bawang putih', price: 'Rp38.000 / kg' },
  { item: 'Cabai merah besar', price: 'Rp64.150 / kg' },
];

// Cadangan bila tabel perlu 9–10 baris (harga yang sama-sama muncul di
// ketiga sumber silang): gula pasir premium Rp20.700/kg, minyak goreng
// kemasan bermerk 1 Rp24.300/liter, cabai rawit merah Rp89.450/kg.
export const pihpsExtra = [
  { item: 'Gula pasir premium', price: 'Rp20.700 / kg' },
  { item: 'Minyak goreng kemasan bermerk', price: 'Rp24.300 / liter' },
  { item: 'Cabai rawit merah', price: 'Rp89.450 / kg' },
];

// Harga dalam rupiah per satuan, dipakai alat Keranjang belanja mingguan
// (app/basket.js) supaya total belanja dihitung dari angka yang sama
// dengan tabel di atas — satu sumber kebenaran, bukan dua salinan angka.
export const pihpsNumeric = [
  { id: 'beras', item: 'Beras Medium I', unit: 'kg', price: 16700 },
  { id: 'telur', item: 'Telur ayam ras', unit: 'kg', price: 28950 },
  { id: 'ayam', item: 'Daging ayam ras', unit: 'kg', price: 38300 },
  { id: 'gula', item: 'Gula pasir lokal', unit: 'kg', price: 19650 },
  { id: 'minyak', item: 'Minyak goreng curah', unit: 'liter', price: 20200 },
  { id: 'bawang-merah', item: 'Bawang merah', unit: 'kg', price: 39300 },
  { id: 'bawang-putih', item: 'Bawang putih', unit: 'kg', price: 38000 },
  { id: 'cabai', item: 'Cabai merah besar', unit: 'kg', price: 64150 },
];
