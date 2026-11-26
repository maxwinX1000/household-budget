// DompetKeluarga — data rumah tangga contoh dan angka acuan nasional.
// Semua angka acuan diverifikasi dari sumber resmi sebelum ditulis di sini
// (BPS Susenas, Kemnaker, Pertamina, BPJS Kesehatan). Angka rumah tangga
// contoh disusun agar saling konsisten: jumlah pengeluaran per kategori sama
// dengan jumlah rincian pengeluarannya, dan total anggaran sama dengan
// penghasilan.

export const household = {
  name: 'Keluarga Sari & Budi',
  city: 'Jakarta',
  members: 4,
  membersNote: '2 dewasa + 2 anak',
  month: 'November 2026',
  monthIndex: 10,
  income: 8500000,
  incomeSources: [
    { label: 'Gaji Budi (UMP DKI Jakarta 2026)', amount: 5729876 },
    { label: 'Usaha rumahan Sari', amount: 2770124 },
  ],
};

export const categories = [
  { id: 'makanan', label: 'Makanan & minuman', color: '#2f6b4f', planned: 2900000 },
  { id: 'perumahan', label: 'Perumahan', color: '#c99a2b', planned: 1925000 },
  { id: 'transportasi', label: 'Transportasi', color: '#3a6ea5', planned: 900000 },
  { id: 'pendidikan', label: 'Pendidikan', color: '#7a5aa0', planned: 800000 },
  { id: 'kesehatan', label: 'Kesehatan', color: '#c25b7a', planned: 350000 },
  { id: 'pakaian', label: 'Pakaian & perawatan', color: '#5b8c8a', planned: 250000 },
  { id: 'komunikasi', label: 'Komunikasi', color: '#8a6d3b', planned: 275000 },
  { id: 'hiburan', label: 'Hiburan & makan di luar', color: '#d9552c', planned: 350000 },
  { id: 'tabungan', label: 'Tabungan', color: '#4a7c59', planned: 600000 },
  { id: 'darurat', label: 'Dana tak terduga', color: '#6b6a5e', planned: 150000 },
];

// Rincian pengeluaran November 2026. Jumlah per kategori sama persis dengan
// kolom "terpakai" di halaman anggaran, jadi semua halaman konsisten.
export const expenses = [
  // Makanan & minuman — 2.745.000
  { date: '2026-11-02', cat: 'makanan', note: 'Beras 10 kg', amount: 146700 },
  { date: '2026-11-04', cat: 'makanan', note: 'Belanja pasar', amount: 412000 },
  { date: '2026-11-09', cat: 'makanan', note: 'Belanja mingguan', amount: 385000 },
  { date: '2026-11-11', cat: 'makanan', note: 'Gas LPG 12 kg', amount: 145000 },
  { date: '2026-11-15', cat: 'makanan', note: 'Belanja pasar', amount: 398000 },
  { date: '2026-11-16', cat: 'makanan', note: 'Makan siang kantor (2 minggu)', amount: 420000 },
  { date: '2026-11-21', cat: 'makanan', note: 'Belanja mingguan', amount: 372000 },
  { date: '2026-11-22', cat: 'makanan', note: 'Jajan & bekal anak', amount: 96300 },
  { date: '2026-11-24', cat: 'makanan', note: 'Minyak, telur, gula', amount: 185000 },
  { date: '2026-11-25', cat: 'makanan', note: 'Sayur & lauk', amount: 185000 },
  // Perumahan — 1.875.000
  { date: '2026-11-01', cat: 'perumahan', note: 'Kontrakan rumah', amount: 1500000 },
  { date: '2026-11-03', cat: 'perumahan', note: 'Token listrik', amount: 240000 },
  { date: '2026-11-25', cat: 'perumahan', note: 'Air PDAM', amount: 135000 },
  // Transportasi — 812.000
  { date: '2026-11-05', cat: 'transportasi', note: 'Pertalite 40 liter', amount: 400000 },
  { date: '2026-11-08', cat: 'transportasi', note: 'Parkir & tol', amount: 112000 },
  { date: '2026-11-14', cat: 'transportasi', note: 'Ojek online', amount: 180000 },
  { date: '2026-11-20', cat: 'transportasi', note: 'Servis motor', amount: 120000 },
  // Pendidikan — 800.000
  { date: '2026-11-05', cat: 'pendidikan', note: 'SPP anak', amount: 600000 },
  { date: '2026-11-12', cat: 'pendidikan', note: 'Buku & alat tulis', amount: 120000 },
  { date: '2026-11-20', cat: 'pendidikan', note: 'Les renang', amount: 80000 },
  // Kesehatan — 296.000
  { date: '2026-11-10', cat: 'kesehatan', note: 'BPJS Kesehatan 4 orang', amount: 140000 },
  { date: '2026-11-17', cat: 'kesehatan', note: 'Obat & vitamin', amount: 96000 },
  { date: '2026-11-23', cat: 'kesehatan', note: 'Periksa gigi', amount: 60000 },
  // Pakaian & perawatan — 185.000
  { date: '2026-11-07', cat: 'pakaian', note: 'Seragam sekolah', amount: 120000 },
  { date: '2026-11-19', cat: 'pakaian', note: 'Sandal', amount: 65000 },
  // Komunikasi — 300.000
  { date: '2026-11-01', cat: 'komunikasi', note: 'Internet rumah', amount: 200000 },
  { date: '2026-11-06', cat: 'komunikasi', note: 'Pulsa', amount: 100000 },
  // Hiburan & makan di luar — 412.000
  { date: '2026-11-08', cat: 'hiburan', note: 'Makan di luar', amount: 245000 },
  { date: '2026-11-15', cat: 'hiburan', note: 'Nonton bioskop', amount: 167000 },
  // Tabungan — 600.000
  { date: '2026-11-01', cat: 'tabungan', note: 'Transfer ke rekening tabungan', amount: 600000 },
  // Dana tak terduga — 85.000
  { date: '2026-11-18', cat: 'darurat', note: 'Perbaiki kran bocor', amount: 85000 },
];

// Tren 6 bulan terakhir (Juni–November 2026): penghasilan tetap, pengeluaran
// berfluktuasi, tabungan adalah selisihnya.
export const months = [
  { label: 'Jun', income: 8500000, spent: 7820000 },
  { label: 'Jul', income: 8500000, spent: 8050000 },
  { label: 'Agu', income: 8500000, spent: 7940000 },
  { label: 'Sep', income: 8500000, spent: 8210000 },
  { label: 'Okt', income: 8500000, spent: 7980000 },
  { label: 'Nov', income: 8500000, spent: 8110000 },
];

export const goals = [
  {
    id: 'darurat',
    name: 'Dana darurat',
    note: '3 bulan pengeluaran (3 × Rp8.500.000)',
    target: 25500000,
    saved: 9750000,
    monthly: 300000,
  },
  {
    id: 'rumah',
    name: 'DP rumah subsidi',
    note: 'Uang muka rumah subsidi',
    target: 20000000,
    saved: 12400000,
    monthly: 100000,
  },
  {
    id: 'pendidikan',
    name: 'Pendidikan anak',
    note: 'Biaya masuk sekolah lanjutan',
    target: 15000000,
    saved: 6200000,
    monthly: 150000,
  },
  {
    id: 'liburan',
    name: 'Liburan keluarga',
    note: 'Liburan akhir tahun ke Yogyakarta',
    target: 4000000,
    saved: 3100000,
    monthly: 50000,
  },
];

// Tagihan rutin. Status dihitung dari tanggal jatuh tempo terhadap tanggal
// 26 November 2026: lunas, terlambat, atau segera.
export const bills = [
  { id: 'internet', name: 'Internet rumah', amount: 200000, due: 1, paid: true },
  { id: 'spp', name: 'SPP anak', amount: 600000, due: 5, paid: true },
  { id: 'bpjs', name: 'BPJS Kesehatan (4 orang)', amount: 140000, due: 10, paid: true },
  { id: 'rt', name: 'Iuran RT', amount: 50000, due: 10, paid: false },
  { id: 'les', name: 'Les renang', amount: 80000, due: 20, paid: true },
  { id: 'air', name: 'Air PDAM', amount: 135000, due: 25, paid: true },
  { id: 'tv', name: 'Langganan TV', amount: 99000, due: 28, paid: false },
];

// Angka acuan nasional — semuanya terverifikasi dari sumber resmi.
export const benchmarks = {
  susenas2026: {
    title: 'Susenas Maret 2026 (BPS)',
    total: 1657281,
    food: 825306,
    nonFood: 831974,
    foodItems: [
      { label: 'Padi-padian', amount: 92141 },
      { label: 'Makanan & minuman jadi', amount: 277302 },
      { label: 'Rokok & tembakau', amount: 94180 },
      { label: 'Sayur-sayuran', amount: 65257 },
      { label: 'Ikan, udang, cumi, kerang', amount: 63533 },
      { label: 'Buah-buahan', amount: 46010 },
      { label: 'Telur & susu', amount: 44915 },
      { label: 'Daging', amount: 40352 },
      { label: 'Kacang-kacangan', amount: 15642 },
      { label: 'Umbi-umbian', amount: 10266 },
    ],
    nonFoodItems: [
      { label: 'Perumahan & fasilitas rumah tangga', amount: 424251 },
      { label: 'Aneka barang & jasa', amount: 208038 },
      { label: 'Pajak, pungutan & asuransi', amount: 68869 },
      { label: 'Barang tahan lama', amount: 63462 },
      { label: 'Pakaian, alas kaki & tutup kepala', amount: 39908 },
      { label: 'Keperluan pesta & upacara', amount: 27444 },
    ],
  },
  susenas2024: {
    title: 'Susenas 2024 (BPS)',
    total: 1500556,
    food: 751789,
    foodShare: 50.1,
  },
  povertyLine: { title: 'Garis kemiskinan, Maret 2025 (BPS)', amount: 609160 },
  middleClass: {
    title: 'Kelas menengah 2024 (BPS)',
    people: 47900000,
    low: 2040262,
    high: 9909844,
    foodShare: 41.67,
    housingShare: 28.52,
  },
  ump: [
    { province: 'DKI Jakarta', amount: 5729876, note: 'Tertinggi; naik 6,17% dari 2025' },
    { province: 'Jawa Tengah', amount: 2327386, note: '' },
    { province: 'Jawa Barat', amount: 2317601, note: 'Terendah' },
  ],
  prices: [
    { item: 'Beras medium', price: 'Rp14.670 / kg', source: 'BPS, November 2026' },
    { item: 'Beras premium', price: 'Rp16.548 / kg', source: 'BPS, November 2026' },
    { item: 'Pertalite (RON 90)', price: 'Rp10.000 / liter', source: 'Pertamina, November 2026' },
    { item: 'Pertamax', price: 'Rp15.950 / liter', source: 'Pertamina, November 2026' },
    { item: 'Biosolar subsidi', price: 'Rp6.800 / liter', source: 'Pertamina, November 2026' },
  ],
  bpjs: [
    { cls: 'Kelas 1', amount: 150000, note: 'Dibayar penuh peserta' },
    { cls: 'Kelas 2', amount: 100000, note: 'Dibayar penuh peserta' },
    { cls: 'Kelas 3', amount: 35000, note: 'Tarif Rp42.000, subsidi pemerintah Rp7.000' },
    { cls: 'Pekerja penerima upah', amount: null, note: '5% dari gaji (4% pemberi kerja, 1% pekerja)' },
  ],
};

export const sources = [
  'BPS — Pengeluaran untuk Konsumsi Penduduk Indonesia, Maret 2026 (Susenas)',
  'BPS — Indikator Kesejahteraan Rakyat 2024 dan Susenas 2024',
  'BPS — Garis kemiskinan Maret 2025',
  'Kementerian Ketenagakerjaan — UMP 2026; Keputusan Gubernur DKI Jakarta 1142/2025',
  'BPS — Harga beras November 2026; Pertamina — Harga BBM November 2026',
  'BPJS Kesehatan — Iuran peserta mandiri, Perpres 64/2020 (berlaku 2025)',
];
