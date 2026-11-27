// Data acuan tambahan DompetKeluarga — UMP 2026 dua belas provinsi.
// Angka terverifikasi dari Kementerian Ketenagakerjaan (PP 49/2025,
// berlaku 1 Januari 2026), dicek silang dengan Kompas, Talenta, dan
// industry.co.id — ketiganya konsisten. Dipisah dari data.js supaya berkas
// data utama tidak perlu ditulis ulang setiap kali acuannya bertambah.
// Catatan: Jawa Tengah 2.327.386 — satu sumber menulis 2.317.386, itu
// salah ketik; mayoritas sumber dan data v1 yang sudah terverifikasi
// sama-sama 2.327.386.

export const ump2026 = [
  { province: 'DKI Jakarta', amount: 5729876, note: 'Tertinggi; naik 6,17% dari 2025' },
  { province: 'Aceh', amount: 3932552, note: '' },
  { province: 'Riau', amount: 3780495, note: '' },
  { province: 'Sumatera Utara', amount: 3228949, note: '' },
  { province: 'Bali', amount: 3207459, note: '' },
  { province: 'Sumatera Barat', amount: 3182955, note: '' },
  { province: 'Banten', amount: 3100881, note: '' },
  { province: 'NTB', amount: 2673861, note: '' },
  { province: 'Jawa Timur', amount: 2446880, note: '' },
  { province: 'DI Yogyakarta', amount: 2417495, note: '' },
  { province: 'Jawa Tengah', amount: 2327386, note: '' },
  { province: 'Jawa Barat', amount: 2317601, note: 'Terendah' },
];

export const umpSource = 'Kementerian Ketenagakerjaan — UMP 2026, PP 49/2025';

function fmtIdr(n) {
  return 'Rp' + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

// Penghasilan keluarga ini dibanding UMP satu provinsi: selisih rupiah dan
// persen, plus perbandingan dengan pengeluaran per kapita nasional.
export function compareWithUmp(income, umpAmount, nationalPerCapita) {
  const diff = income - umpAmount;
  const pctDiff = umpAmount ? Math.round((Math.abs(diff) / umpAmount) * 1000) / 10 : 0;
  const above = diff >= 0;
  const pctText = String(pctDiff).replace('.', ',');
  return {
    diff,
    pctDiff,
    above,
    sentence:
      `Penghasilan keluarga ini ${fmtIdr(Math.abs(diff))} (${pctText}% ` +
      `${above ? 'di atas' : 'di bawah'} UMP provinsi ini). ` +
      `Sebagai pembanding, pengeluaran rata-rata nasional ${fmtIdr(nationalPerCapita)} per kapita per bulan (BPS, Maret 2026).`,
  };
}
