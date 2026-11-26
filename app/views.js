// Halaman-halaman DompetKeluarga. Setiap fungsi menerima satu konteks yang
// disiapkan main.js (data + angka yang sudah dihitung dari simpanan lokal),
// lalu mengembalikan HTML halaman itu. Semua nilai lolos escape dulu.

import { fmt, fmtShort, donut, legend, groupBars, lineChart, hbars } from './charts.js';

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
const pct = (a, b) => (b ? Math.round((a / b) * 1000) / 10 : 0);
const dateId = (d) => d.slice(8, 10) + ' Nov';

function etaText(goal) {
  const left = goal.target - goal.saved;
  if (left <= 0) return 'Tercapai';
  const m = Math.ceil(left / goal.monthly);
  if (m < 12) return '±' + m + ' bulan lagi';
  return '±' + Math.floor(m / 12) + ' thn ' + (m % 12) + ' bln lagi';
}

function billStatus(b, today) {
  if (b.paid) return { label: 'Lunas', cls: 'ok' };
  if (b.due < today) return { label: 'Terlambat ' + (today - b.due) + ' hari', cls: 'late' };
  if (b.due - today <= 3) return { label: 'Segera', cls: 'soon' };
  return { label: 'Mendatang', cls: 'todo' };
}

export function dashboard(c) {
  const { t } = c;
  const top = [...c.actualByCat].sort((a, b) => b.actual - a.actual);
  const nextBill = c.bills.filter((b) => !b.paid).sort((a, b) => a.due - b.due)[0];
  const nearestGoal = [...c.goals].sort((a, b) => b.saved / b.target - a.saved / a.target)[0];
  const rows = c.expenses.slice(-5).reverse();
  return `<section class="hero">
  <p class="kicker">${esc(c.household.month)} · ${esc(c.household.city)}</p>
  <h1>Anggaran ${esc(c.household.name)}</h1>
  <p class="lede">Satu tempat untuk merencanakan belanja, mencatat pengeluaran, mengejar target menabung, dan tidak ketinggalan tagihan — dengan angka acuan Indonesia yang nyata.</p>
  <div class="kpis">
    <div class="kpi"><span>Penghasilan</span><b>${fmt(t.income)}</b><small>per bulan</small></div>
    <div class="kpi"><span>Terpakai</span><b>${fmt(t.actual)}</b><small>${pct(t.actual, t.income)}% dari penghasilan</small></div>
    <div class="kpi ${t.remaining < 0 ? 'bad' : 'good'}"><span>Sisa anggaran</span><b>${fmt(t.remaining)}</b><small>${t.remaining < 0 ? 'anggaran terlampaui' : 'masih aman'}</small></div>
    <div class="kpi"><span>Tabungan</span><b>${fmt(t.saved)}</b><small>tingkat menabung ${pct(t.saved, t.income)}%</small></div>
  </div>
</section>
<section class="grid2">
  <div class="card">
    <h2>Ke mana uang pergi</h2>
    <div class="donut-row">${donut(top.map((x) => ({ label: x.label, value: x.actual, color: x.color })))
    }${legend(top.slice(0, 5).map((x) => ({ label: x.label, value: x.actual, color: x.color })))}</div>
    <p class="note">Kategori terbesar bulan ini: <b>${esc(top[0].label)}</b> (${fmt(top[0].actual)}, ${pct(top[0].actual, t.actual)}% dari pengeluaran).</p>
    <p><a class="btn" href="#/anggaran">Lihat anggaran lengkap →</a></p>
  </div>
  <div class="card">
    <h2>Pemasukan vs pengeluaran</h2>
    ${groupBars(
      [
        { label: 'Pemasukan', color: '#2f6b4f', values: c.months.map((m) => m.income) },
        { label: 'Pengeluaran', color: '#d9552c', values: c.months.map((m) => m.spent) },
      ],
      c.months.map((m) => m.label),
    )}
    <p class="note">Enam bulan terakhir penghasilan tetap ${fmtShort(t.income)}; pengeluaran tertinggi ${fmtShort(Math.max(...c.months.map((m) => m.spent)))} (Sep).</p>
  </div>
</section>
<section class="grid2">
  <div class="card">
    <h2>Tagihan berikutnya</h2>
    ${nextBill
      ? `<p class="big">${esc(nextBill.name)} — <b>${fmt(nextBill.amount)}</b></p>
    <p>Jatuh tempo ${nextBill.due} November. Status: <span class="badge ${billStatus(nextBill, c.today).cls}">${billStatus(nextBill, c.today).label}</span></p>
    <p><a class="btn" href="#/tagihan">Semua tagihan →</a></p>`
      : '<p>Semua tagihan bulan ini sudah lunas.</p>'}
  </div>
  <div class="card">
    <h2>Target terdekat</h2>
    <p class="big">${esc(nearestGoal.name)} — <b>${pct(nearestGoal.saved, nearestGoal.target)}%</b></p>
    <div class="bar"><span style="width:${pct(nearestGoal.saved, nearestGoal.target)}%"></span></div>
    <p>${fmt(nearestGoal.saved)} dari ${fmt(nearestGoal.target)} · ${etaText(nearestGoal)}</p>
    <p><a class="btn" href="#/tujuan">Semua tujuan →</a></p>
  </div>
</section>
<section class="card">
  <h2>Pengeluaran terakhir</h2>
  <table class="tbl"><thead><tr><th>Tanggal</th><th>Keterangan</th><th>Kategori</th><th class="num">Jumlah</th></tr></thead><tbody>
  ${rows.map((e) => `<tr><td>${dateId(e.date)}</td><td>${esc(e.note)}</td><td>${esc(c.catLabel(e.cat))}</td><td class="num">${fmt(e.amount)}</td></tr>`).join('')}
  </tbody></table>
  <p><a class="btn" href="#/pengeluaran">Catat pengeluaran →</a></p>
</section>`;
}

export function budget(c) {
  const { t } = c;
  const rows = c.actualByCat.map((x) => {
    const diff = x.planned - x.actual;
    const over = diff < 0;
    const w = Math.min(100, pct(x.actual, x.planned));
    return `<tr>
      <td><span class="swatch" style="background:${x.color}"></span> ${esc(x.label)}</td>
      <td class="num"><input type="number" min="0" step="1000" value="${x.planned}" data-plan="${x.id}" aria-label="Rencana ${esc(x.label)}"></td>
      <td class="num">${fmt(x.actual)}</td>
      <td><div class="bar small"><span style="width:${w}%" class="${over ? 'over' : ''}"></span></div></td>
      <td class="num ${over ? 'bad' : 'good'}">${over ? 'Lewat ' + fmt(-diff) : 'Sisa ' + fmt(diff)}</td>
      <td>${x.userAdded ? `<button class="linkbtn" data-action="del-cat" data-id="${x.id}">Hapus</button>` : ''}</td>
    </tr>`;
  }).join('');
  const foodShare = pct(c.actualByCat.find((x) => x.id === 'makanan')?.actual || 0, t.actual);
  return `<h1>Anggaran bulanan</h1>
<p class="lede">Rencana belanja ${esc(c.household.month)} untuk ${esc(c.household.name)}. Ubah angka rencana di kolomnya — total dihitung ulang langsung. Angka terpakai dijumlahkan dari catatan pengeluaran.</p>
<div class="kpis">
  <div class="kpi"><span>Total rencana</span><b>${fmt(t.planned)}</b><small>dari penghasilan ${fmt(t.income)}</small></div>
  <div class="kpi"><span>Terpakai</span><b>${fmt(t.actual)}</b><small>${pct(t.actual, t.planned)}% dari rencana</small></div>
  <div class="kpi"><span>Sisa rencana</span><b>${fmt(t.planned - t.actual)}</b><small>${t.planned - t.actual < 0 ? 'melewati rencana' : 'masih dalam rencana'}</small></div>
</div>
<section class="card">
<table class="tbl"><thead><tr><th>Kategori</th><th class="num">Rencana</th><th class="num">Terpakai</th><th>Kemajuan</th><th class="num">Selisih</th><th></th></tr></thead><tbody>${rows}</tbody>
<tfoot><tr><td><b>Total</b></td><td class="num"><b>${fmt(t.planned)}</b></td><td class="num"><b>${fmt(t.actual)}</b></td><td></td><td class="num"><b>${fmt(t.planned - t.actual)}</b></td><td></td></tr></tfoot></table>
<p class="note">Aturan praktis 50/30/20: kebutuhan 50%, keinginan 30%, tabungan 20%. Rumah tangga ini: kebutuhan ${pct(t.actual - t.saved, t.income)}%, tabungan ${pct(t.saved, t.income)}%.</p>
</section>
<section class="grid2">
  <div class="card">
    <h2>Tambah kategori</h2>
    <form data-form="add-cat" class="form">
      <label>Nama kategori <input name="name" required maxlength="40" placeholder="mis. Arisan"></label>
      <label>Rencana per bulan (Rp) <input name="planned" type="number" min="0" step="1000" required placeholder="100000"></label>
      <button class="btn" type="submit">Tambah kategori</button>
    </form>
  </div>
  <div class="card">
    <h2>Bandingkan dengan rata-rata nasional</h2>
    <p>Porsi makanan rumah tangga ini <b>${foodShare}%</b> dari pengeluaran, sementara rata-rata nasional <b>50,1%</b> (BPS Susenas 2024). Porsi makanan yang lebih kecil dari rata-rata wajar untuk penghasilan di atas rata-rata — tapi tetap pantau pos makanan jadi, yang secara nasional sudah Rp277.302 per kapita per bulan (BPS, Maret 2026).</p>
    <p><a class="btn" href="#/laporan">Lihat laporan lengkap →</a></p>
  </div>
</section>`;
}

export function expenses(c) {
  const f = c.filter;
  const list = c.expenses
    .filter((e) => !f || e.cat === f)
    .slice()
    .sort((a, b) => (a.date < b.date ? 1 : -1));
  const shown = list.reduce((a, e) => a + e.amount, 0);
  const opts = c.categories.map((x) => `<option value="${x.id}" ${f === x.id ? 'selected' : ''}>${esc(x.label)}</option>`).join('');
  return `<h1>Catat pengeluaran</h1>
<p class="lede">Setiap rupiah yang keluar dicatat di sini — dan langsung memperbarui anggaran, dasbor, dan laporan.</p>
<section class="grid2">
  <div class="card">
    <h2>Pengeluaran baru</h2>
    <form data-form="add-expense" class="form">
      <label>Tanggal <input name="date" type="date" value="2026-11-26" required></label>
      <label>Kategori <select name="cat">${c.categories.map((x) => `<option value="${x.id}">${esc(x.label)}</option>`).join('')}</select></label>
      <label>Keterangan <input name="note" required maxlength="60" placeholder="mis. Belanja pasar"></label>
      <label>Jumlah (Rp) <input name="amount" type="number" min="100" step="100" required placeholder="50000"></label>
      <button class="btn" type="submit">Simpan pengeluaran</button>
    </form>
  </div>
  <div class="card">
    <h2>Ringkasan bulan ini</h2>
    <p class="big">${c.expenses.length} catatan · ${fmt(c.totals.actual)}</p>
    <p>Pengeluaran terbesar: <b>${esc(c.biggest.note)}</b> (${fmt(c.biggest.amount)}, ${dateId(c.biggest.date)}).</p>
    <p>Kategori yang paling sering dicatat: <b>${esc(c.mostFrequent)}</b>.</p>
    <label class="inline">Saring kategori
      <select data-filter>${'<option value="">Semua kategori</option>'}${opts}</select>
    </label>
  </div>
</section>
<section class="card">
  <h2>Daftar pengeluaran ${f ? '— ' + esc(c.catLabel(f)) : ''} <span class="muted">(${fmt(shown)} ditampilkan)</span></h2>
  <table class="tbl"><thead><tr><th>Tanggal</th><th>Keterangan</th><th>Kategori</th><th class="num">Jumlah</th><th></th></tr></thead><tbody>
  ${list.map((e) => `<tr><td>${dateId(e.date)}</td><td>${esc(e.note)}</td><td>${esc(c.catLabel(e.cat))}</td><td class="num">${fmt(e.amount)}</td><td><button class="linkbtn" data-action="del-expense" data-id="${e.id}">Hapus</button></td></tr>`).join('')}
  </tbody></table>
</section>`;
}

export function goals(c) {
  const cards = c.goals.map((g) => {
    const p = pct(g.saved, g.target);
    return `<div class="card goal">
    <h2>${esc(g.name)}</h2>
    <p class="muted">${esc(g.note)}</p>
    <div class="bar"><span style="width:${p}%"></span></div>
    <p class="big">${fmt(g.saved)} <span class="muted">dari ${fmt(g.target)}</span> · <b>${p}%</b></p>
    <p>Iuran ${fmt(g.monthly)}/bulan · ${etaText(g)}</p>
    <p><button class="btn small" data-action="goal-add" data-id="${g.id}" data-amount="100000">+ Rp100.000</button>
    <button class="btn small ghost" data-action="goal-add" data-id="${g.id}" data-amount="50000">+ Rp50.000</button></p>
  </div>`;
  }).join('');
  const totalSaved = c.goals.reduce((a, g) => a + g.saved, 0);
  const totalTarget = c.goals.reduce((a, g) => a + g.target, 0);
  return `<h1>Tujuan menabung</h1>
<p class="lede">Total terkumpul ${fmt(totalSaved)} dari ${fmt(totalTarget)} (${pct(totalSaved, totalTarget)}%). Iuran bulanan keempat tujuan ini ${fmt(c.goals.reduce((a, g) => a + g.monthly, 0))} — sama dengan anggaran tabungan bulan ini.</p>
<section class="grid2">${cards}</section>
<section class="card">
  <h2>Buat tujuan baru</h2>
  <form data-form="add-goal" class="form inline-form">
    <label>Nama tujuan <input name="name" required maxlength="40" placeholder="mis. Umroh"></label>
    <label>Target (Rp) <input name="target" type="number" min="100000" step="100000" required placeholder="10000000"></label>
    <label>Iuran/bulan (Rp) <input name="monthly" type="number" min="10000" step="10000" required placeholder="200000"></label>
    <button class="btn" type="submit">Tambah tujuan</button>
  </form>
  <p class="note">Dana darurat idealnya 3–6 bulan pengeluaran. Untuk rumah tangga ini: 3 bulan = ${fmt(c.t.income * 3)}.</p>
</section>`;
}

export function bills(c) {
  const rows = c.bills.map((b) => {
    const s = billStatus(b, c.today);
    return `<tr>
      <td>${esc(b.name)}</td><td>${b.due} November</td><td class="num">${fmt(b.amount)}</td>
      <td><span class="badge ${s.cls}">${s.label}</span></td>
      <td><button class="btn small ${b.paid ? 'ghost' : ''}" data-action="toggle-bill" data-id="${b.id}">${b.paid ? 'Batalkan lunas' : 'Tandai lunas'}</button></td>
    </tr>`;
  }).join('');
  const unpaid = c.bills.filter((b) => !b.paid);
  const unpaidSum = unpaid.reduce((a, b) => a + b.amount, 0);
  const late = unpaid.filter((b) => b.due < c.today);
  return `<h1>Tagihan &amp; jatuh tempo</h1>
<p class="lede">Tagihan rutin November 2026. Tandai lunas begitu dibayar — statusnya ikut berubah di dasbor.</p>
<div class="kpis">
  <div class="kpi"><span>Belum dibayar</span><b>${unpaid.length} tagihan</b><small>${fmt(unpaidSum)} masih harus dibayar</small></div>
  <div class="kpi ${late.length ? 'bad' : 'good'}"><span>Terlambat</span><b>${late.length} tagihan</b><small>${late.length ? late.map((b) => esc(b.name)).join(', ') : 'tidak ada yang terlambat'}</small></div>
  <div class="kpi"><span>Sudah lunas</span><b>${c.bills.length - unpaid.length} dari ${c.bills.length}</b><small>${fmt(c.bills.reduce((a, b) => a + (b.paid ? b.amount : 0), 0))} terbayar</small></div>
</div>
<section class="card">
<table class="tbl"><thead><tr><th>Tagihan</th><th>Jatuh tempo</th><th class="num">Jumlah</th><th>Status</th><th></th></tr></thead><tbody>${rows}</tbody></table>
<p class="note">Iuran BPJS Kesehatan dihitung per orang: kelas 3 Rp35.000 (tarif Rp42.000 dikurangi subsidi pemerintah Rp7.000) — untuk 4 orang jadi Rp140.000 per bulan (Perpres 64/2020).</p>
</section>`;
}

export function reports(c) {
  const { t } = c;
  const food = c.actualByCat.find((x) => x.id === 'makanan');
  const foodShare = pct(food?.actual || 0, t.actual);
  const over = c.actualByCat.filter((x) => x.actual > x.planned);
  const top = [...c.actualByCat].sort((a, b) => b.actual - a.actual)[0];
  const perCapita = Math.round(t.actual / c.household.members);
  const nat = c.benchmarks.susenas2026;
  const savings = c.months.map((m) => m.income - m.spent);
  return `<h1>Laporan &amp; wawasan</h1>
<p class="lede">Bulan ${esc(c.household.month)} dalam angka — dan bagaimana posisinya dibanding rata-rata nasional.</p>
<section class="grid2">
  <div class="card"><h2>Rencana vs terpakai</h2>${hbars(c.actualByCat.filter((x) => x.id !== 'tabungan' && x.id !== 'darurat'))}</div>
  <div class="card"><h2>Tabungan 6 bulan terakhir</h2>${lineChart(savings, c.months.map((m) => m.label))}<p class="note">Tabungan bulanan ${fmtShort(Math.min(...savings))}–${fmtShort(Math.max(...savings))}; rata-rata ${fmtShort(savings.reduce((a, b) => a + b, 0) / savings.length)}.</p></div>
</section>
<section class="grid2">
  <div class="card">
    <h2>Temuan bulan ini</h2>
    <ul class="findings">
      <li><b>Kategori terbesar: ${esc(top.label)}</b> — ${fmt(top.actual)} (${pct(top.actual, t.actual)}% dari pengeluaran).</li>
      <li><b>Porsi makanan ${foodShare}%</b> dari pengeluaran, di bawah rata-rata nasional 50,1% (BPS Susenas 2024).</li>
      ${over.length
        ? over.map((x) => `<li><b>${esc(x.label)} lewat rencana</b> ${fmt(x.actual - x.planned)} (${pct(x.actual, x.planned)}% dari rencana).</li>`).join('')
        : '<li>Tidak ada kategori yang lewat rencana bulan ini.</li>'}
      <li><b>Tingkat menabung ${pct(t.saved, t.income)}%</b> — di bawah patokan umum 20%, tapi dana darurat sudah ${pct(c.goals[0].saved, c.goals[0].target)}% dari target.</li>
    </ul>
  </div>
  <div class="card">
    <h2>Rumah tangga ini vs rata-rata nasional</h2>
    <table class="tbl"><thead><tr><th>Per kapita / bulan</th><th class="num">Keluarga ini</th><th class="num">Nasional (BPS, Mar 2026)</th></tr></thead><tbody>
      <tr><td>Total pengeluaran</td><td class="num">${fmt(perCapita)}</td><td class="num">${fmt(nat.total)}</td></tr>
      <tr><td>Makanan</td><td class="num">${fmt(Math.round((food?.actual || 0) / c.household.members))}</td><td class="num">${fmt(nat.food)}</td></tr>
      <tr><td>Perumahan</td><td class="num">${fmt(Math.round((c.actualByCat.find((x) => x.id === 'perumahan')?.actual || 0) / c.household.members))}</td><td class="num">${fmt(424251)}</td></tr>
    </tbody></table>
    <p class="note">Pengeluaran per kapita keluarga ini ${pct(perCapita, nat.total)}% dari rata-rata nasional — wajar untuk rumah tangga berpenghasilan UMP Jakarta.</p>
  </div>
</section>
<section class="card">
  <h2>Tiga langkah bulan depan</h2>
  <ol class="steps">
    <li><b>Batasi makan di luar.</b> Pos hiburan &amp; makan di luar lewat ${fmt((c.actualByCat.find((x) => x.id === 'hiburan')?.actual || 0) - (c.actualByCat.find((x) => x.id === 'hiburan')?.planned || 0))} dari rencana — masak di rumah dua kali seminggu mengembalikan sekitar Rp200.000.</li>
    <li><b>Bayar iuran RT yang terlambat</b> (Rp50.000, jatuh tempo 10 November) sebelum menambah pengeluaran hiburan.</li>
    <li><b>Naikkan tabungan Rp100.000</b> begitu dana darurat mencapai 50% — tingkat menabung naik dari ${pct(t.saved, t.income)}% ke ${pct(t.saved + 100000, t.income)}%.</li>
  </ol>
</section>`;
}

export function prices(c) {
  const b = c.benchmarks;
  return `<h1>Harga &amp; acuan</h1>
<p class="lede">Angka-angka resmi yang dipakai seluruh situs ini — supaya anggaran disusun dari harga yang benar, bukan perkiraan.</p>
<section class="grid2">
  <div class="card">
    <h2>Harga pangan &amp; BBM</h2>
    <table class="tbl"><thead><tr><th>Komoditas</th><th class="num">Harga</th><th>Sumber</th></tr></thead><tbody>
    ${b.prices.map((p) => `<tr><td>${esc(p.item)}</td><td class="num">${esc(p.price)}</td><td>${esc(p.source)}</td></tr>`).join('')}
    </tbody></table>
    <p class="note">Harga BBM subsidi (Pertalite &amp; Biosolar) dijamin pemerintah tidak naik sampai 31 Desember 2026.</p>
  </div>
  <div class="card">
    <h2>Iuran BPJS Kesehatan</h2>
    <table class="tbl"><thead><tr><th>Kelas</th><th class="num">Iuran / orang / bulan</th><th>Keterangan</th></tr></thead><tbody>
    ${b.bpjs.map((x) => `<tr><td>${esc(x.cls)}</td><td class="num">${x.amount ? fmt(x.amount) : '—'}</td><td>${esc(x.note)}</td></tr>`).join('')}
    </tbody></table>
    <p class="note">Sumber: Perpres 64/2020, berlaku 2025. Kelas rawat inap sedang beralih ke Kelas Rawat Inap Standar (KRIS, Perpres 59/2024).</p>
  </div>
</section>
<section class="grid2">
  <div class="card">
    <h2>Upah minimum 2026</h2>
    <table class="tbl"><thead><tr><th>Provinsi</th><th class="num">UMP / bulan</th><th>Keterangan</th></tr></thead><tbody>
    ${b.ump.map((u) => `<tr><td>${esc(u.province)}</td><td class="num">${fmt(u.amount)}</td><td>${esc(u.note)}</td></tr>`).join('')}
    </tbody></table>
    <p class="note">Sumber: Kementerian Ketenagakerjaan; UMP DKI Jakarta ditetapkan lewat Keputusan Gubernur 1142/2025, berlaku 1 Januari 2026.</p>
  </div>
  <div class="card">
    <h2>Acuan lain</h2>
    <dl class="facts">
      <dt>Garis kemiskinan</dt><dd>${fmt(b.povertyLine.amount)} per kapita per bulan — ${esc(b.povertyLine.title)}</dd>
      <dt>Kelas menengah 2024</dt><dd>${(b.middleClass.people / 1000000).toFixed(1).replace('.', ',')} juta orang; pengeluaran ${fmt(b.middleClass.low)}–${fmt(b.middleClass.high)} per kapita per bulan; porsi makanan ${String(b.middleClass.foodShare).replace('.', ',')}% — ${esc(b.middleClass.title)}</dd>
      <dt>Pengeluaran rata-rata nasional</dt><dd>${fmt(b.susenas2026.total)} per kapita per bulan; makanan ${fmt(b.susenas2026.food)} (${pct(b.susenas2026.food, b.susenas2026.total)}%) — ${esc(b.susenas2026.title)}</dd>
    </dl>
  </div>
</section>
<section class="card">
  <h2>Rincian pengeluaran nasional per kapita (BPS, Maret 2026)</h2>
  <div class="grid2">
    <div><h3>Makanan — ${fmt(b.susenas2026.food)}</h3>
    <table class="tbl"><tbody>${b.susenas2026.foodItems.map((i) => `<tr><td>${esc(i.label)}</td><td class="num">${fmt(i.amount)}</td></tr>`).join('')}</tbody></table></div>
    <div><h3>Bukan makanan — ${fmt(b.susenas2026.nonFood)}</h3>
    <table class="tbl"><tbody>${b.susenas2026.nonFoodItems.map((i) => `<tr><td>${esc(i.label)}</td><td class="num">${fmt(i.amount)}</td></tr>`).join('')}</tbody></table></div>
  </div>
  <p class="note">Sumber: BPS, Pengeluaran untuk Konsumsi Penduduk Indonesia, Maret 2026 (Susenas).</p>
</section>`;
}

export function settings(c) {
  return `<h1>Profil rumah tangga</h1>
<p class="lede">Ubah profil keluarga — dasbor, anggaran, dan laporan ikut menyesuaikan. Perubahan tersimpan di peramban ini.</p>
<section class="card">
  <form data-form="profile" class="form">
    <label>Nama keluarga <input name="name" required maxlength="40" value="${esc(c.household.name)}"></label>
    <label>Kota <input name="city" required maxlength="30" value="${esc(c.household.city)}"></label>
    <label>Jumlah anggota keluarga <input name="members" type="number" min="1" max="12" required value="${c.household.members}"></label>
    <label>Penghasilan per bulan (Rp) <input name="income" type="number" min="0" step="1000" required value="${c.household.income}"></label>
    <button class="btn" type="submit">Simpan profil</button>
  </form>
  <p class="note">Anggaran dan catatan pengeluaran tersimpan di peramban (penyimpanan lokal). Menghapus data peramban akan mengembalikan contoh awal.</p>
  <p><button class="btn ghost" data-action="reset">Kembalikan contoh awal</button></p>
</section>
<section class="card">
  <h2>Tentang situs ini</h2>
  <p>DompetKeluarga adalah situs anggaran rumah tangga statis: semua halaman, alat, dan angka ada di berkas situs sendiri dan bekerja tanpa jaringan. Angka acuan berasal dari BPS (Susenas), Kementerian Ketenagakerjaan, Pertamina, dan BPJS Kesehatan — daftar lengkapnya ada di halaman Harga &amp; acuan.</p>
</section>`;
}

export function missing() {
  return `<h1>Halaman tidak ditemukan</h1>
<p>Tidak ada halaman di alamat ini. <a href="#/">Kembali ke dasbor</a>.</p>`;
}
