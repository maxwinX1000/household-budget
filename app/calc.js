// Kalkulator DompetKeluarga — hitungan murni, tanpa DOM dan tanpa data.
// Semua fungsi menerima angka rupiah dan mengembalikan angka atau kalimat
// yang siap ditampilkan. Halaman Kalkulator (#/kalkulator) memanggil fungsi
// ini saat halaman dirender dan setiap kali pengguna mengubah sebuah input,
// jadi angkanya selalu konsisten dengan profil keluarga yang tersimpan.

export const MONTH_NAMES = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
];

export function idr(n) {
  return 'Rp' + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

export function short(n) {
  if (n >= 1000000) return 'Rp' + (n / 1000000).toFixed(1).replace('.', ',') + ' jt';
  if (n >= 1000) return 'Rp' + Math.round(n / 1000) + ' rb';
  return 'Rp' + Math.round(n);
}

export function pct1(part, whole) {
  if (!whole) return 0;
  return Math.round((part / whole) * 1000) / 10;
}

// Aturan 50/30/20: kebutuhan 50%, keinginan 30%, tabungan 20% dari
// penghasilan. Mengembalikan ketiganya dalam rupiah penuh.
export function split503020(income) {
  const inc = Math.max(0, Math.round(income || 0));
  return { needs: Math.round(inc * 0.5), wants: Math.round(inc * 0.3), savings: Math.round(inc * 0.2) };
}

// Kebutuhan aktual mengikuti definisi yang dipakai situs ini: semua
// pengeluaran bulan ini di luar tabungan.
export function actualNeeds(totalActual, savedActual) {
  return Math.max(0, totalActual - savedActual);
}

// Berapa bulan lagi sampai target tercapai, dari tabungan yang sudah ada
// dan iuran bulanan. Nol berarti target sudah tercapai.
export function monthsToReach(target, saved, monthly) {
  if (monthly <= 0) return null;
  const left = target - saved;
  if (left <= 0) return 0;
  return Math.ceil(left / monthly);
}

// Nama bulan + tahun saat target tercapai, dihitung dari November 2026
// (bulan berjalan situs ini). Contoh: 6 bulan lagi -> "Mei 2027".
export function reachLabel(months) {
  if (months === null) return 'tidak dapat dihitung';
  if (months === 0) return 'sudah tercapai';
  const startYear = 2026;
  const startMonth = 10; // November, indeks 0
  const total = startMonth + months;
  const year = startYear + Math.floor(total / 12);
  const month = total % 12;
  return MONTH_NAMES[month] + ' ' + year;
}

// Total yang terkumpul dalam 12 bulan pertama bila iuran berjalan terus.
export function firstYearTotal(monthly) {
  return Math.max(0, monthly) * 12;
}

// "Potong pengeluaran": bila satu kategori dipangkas RpX per bulan, berapa
// tabungan bulanan yang baru, berapa tingkat menabungnya, dan berapa bulan
// lebih cepat dana darurat tercapai.
export function whatIfCut(income, savedMonthly, cut, emergencyTarget, emergencySaved, emergencyMonthly) {
  const extra = Math.max(0, cut);
  const newSaved = Math.max(0, savedMonthly) + extra;
  const newRate = pct1(newSaved, income);
  const left = Math.max(0, emergencyTarget - emergencySaved);
  const basePace = Math.max(0, emergencyMonthly);
  const monthsNow = basePace > 0 ? Math.ceil(left / basePace) : null;
  const monthsAfter = basePace + extra > 0 ? Math.ceil(left / (basePace + extra)) : null;
  const faster = monthsNow !== null && monthsAfter !== null ? monthsNow - monthsAfter : null;
  return { newSaved, newRate, monthsNow, monthsAfter, faster };
}

// Kalimat perbandingan untuk alat 50/30/20: kebutuhan aktual (total di luar
// tabungan) dan tabungan aktual melawan targetnya dari penghasilan.
export function compareText(income, totalActual, savedActual) {
  const split = split503020(income);
  const needs = actualNeeds(totalActual, savedActual);
  const needsGap = needs - split.needs;
  const saveGap = split.savings - savedActual;
  const needsWord = needsGap > 0 ? 'di atas target' : 'di bawah target';
  const saveWord = saveGap > 0 ? 'kurang' : 'lebih';
  return (
    `Bulan ini kebutuhan keluarga ini ${idr(needs)} (${pct1(needs, income)}% dari penghasilan), ` +
    `${idr(Math.abs(needsGap))} ${needsWord} 50%. Tabungan ${idr(savedActual)} (${pct1(savedActual, income)}%), ` +
    `${idr(Math.abs(saveGap))} ${saveWord} dari target 20% (${idr(split.savings)}).`
  );
}
