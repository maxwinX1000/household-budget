# DompetKeluarga — Anggaran Rumah Tangga Indonesia

[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/maxwinX1000/household-budget/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/maxwinX1000/household-budget/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

Situs anggaran rumah tangga statis untuk keluarga Indonesia: dasbor,
perencana anggaran bulanan, pencatat pengeluaran, tujuan menabung, pengingat
tagihan, laporan, kalkulator anggaran, dan halaman harga & acuan — semuanya
bekerja tanpa jaringan, di desktop maupun di telepon.

## Yang ada di dalamnya

- **Dasbor** — penghasilan, pengeluaran, sisa anggaran, dan tingkat menabung
  bulan ini, plus donat kategori, grafik rencana lawan terpakai delapan
  kategori, dan satu baris putusan: sisa anggaran bulan ini dan berapa
  tingkat menabung naik bila hiburan dipotong Rp100.000.
- **Anggaran bulanan** — rencana per kategori yang bisa diubah, dibandingkan
  dengan yang sudah terpakai, lengkap dengan status lewat/sisa.
- **Catat pengeluaran** — tambah, saring, dan hapus pengeluaran; totalnya
  langsung memperbarui anggaran dan laporan.
- **Tujuan menabung** — dana darurat, DP rumah, pendidikan anak, liburan,
  dengan progres, iuran bulanan, dan perkiraan waktu tercapai.
- **Tagihan & jatuh tempo** — daftar tagihan rutin dengan status lunas,
  terlambat, atau segera, yang bisa ditandai lunas.
- **Laporan & wawasan** — tren tabungan 6 bulan, kartu dana darurat
  (terkumpul, persen, dan perkiraan waktu tercapai), ringkasan enam bulan
  terakhir (Juni–November), temuan bulan ini, dan perbandingan dengan
  rata-rata nasional.
- **Kalkulator anggaran** — pembagi 50/30/20 dari penghasilan dengan
  perbandingan ke porsi aktual keluarga ini, perencana target tabungan
  (pilih tujuan, atur target dan iuran, lihat kapan tercapai), dan alat
  "potong pengeluaran" yang menghitung tabungan baru dan berapa bulan lebih
  cepat dana darurat tercapai.
- **Harga & acuan** — harga beras dan BBM, harga pangan nasional PIHPS
  (Bank Indonesia, 28 November 2026) plus alat keranjang belanja mingguan
  yang menghitung total dari harga tersebut, iuran BPJS Kesehatan, UMP 2026
  dari 12 provinsi plus alat banding UMP, garis kemiskinan, dan rincian
  pengeluaran nasional per kapita.
- **Profil rumah tangga** — ubah nama keluarga, kota, jumlah anggota, dan
  penghasilan; tersimpan di peramban.

Semua perubahan tersimpan di penyimpanan lokal peramban, jadi situs ini
terasa seperti aplikasi sungguhan: tidak ada yang kosong, rusak, atau
placeholder.

## Angka-angka nyata

Angka acuan berasal dari sumber resmi: BPS (Susenas Maret 2026 dan 2024),
Kementerian Ketenagakerjaan (UMP 2026), Pertamina (harga BBM November
2026), PIHPS Nasional Bank Indonesia (harga pangan, 28 November 2026),
dan BPJS Kesehatan (Perpres 64/2020). Keluarga contohnya — Sari
& Budi di Jakarta, 4 orang, penghasilan Rp8.500.000 per bulan — disusun
agar konsisten: jumlah rincian pengeluaran sama dengan total per kategori,
dan total rencana sama dengan penghasilan.

## Menjalankan

Situs ini berkas statis di bawah `app/`, tanpa langkah build:

```sh
node serve.ts        # atau server statis apa pun dengan app/ sebagai root
```

Lalu buka `http://localhost:8080`.

## Menyerahkan

`main.ts` di root menyalin `app/` dan `screenshots/` ke `/output` dan
menulis `/output/dossier.json` dengan `buildDossier` dari
`vendor/makefun-frontend.ts`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Lisensi

MIT — lihat `LICENSE`.
