// Keranjang belanja mingguan DompetKeluarga — hitungan murni, tanpa DOM.
// Menghitung total belanja dari jumlah (kg/liter) per komoditas dikali
// harga PIHPS di food-prices.js, lalu mengalikannya dengan 4,33 untuk
// perkiraan sebulan (52 minggu / 12 bulan). Dipanggil main.js setiap
// kali pengguna mengubah sebuah input jumlah di halaman Harga, jadi
// angkanya selalu konsisten dengan tabel harga di halaman yang sama.

// Jumlah awal per minggu untuk keluarga 4 orang — contoh yang masuk
// akal dan langsung menunjukkan alatnya bekerja (bukan nol semua).
export const basketDefaults = {
  beras: 5,
  telur: 1,
  ayam: 1.5,
  gula: 1,
  minyak: 2,
  'bawang-merah': 0.5,
  'bawang-putih': 0.5,
  cabai: 0.5,
};

// Minggu dalam sebulan yang dipakai situs ini: 52 / 12 = 4,33.
export const WEEKS_PER_MONTH = 4.33;

export function basketWeekly(items, qtyById) {
  return items.reduce((sum, it) => {
    const q = Number(qtyById[it.id]);
    const qty = Number.isFinite(q) && q > 0 ? q : 0;
    return sum + qty * it.price;
  }, 0);
}

export function basketMonthly(weekly) {
  return Math.round(weekly * WEEKS_PER_MONTH);
}

export function basketTotals(items, qtyById) {
  const weekly = basketWeekly(items, qtyById);
  return { weekly, monthly: basketMonthly(weekly) };
}
