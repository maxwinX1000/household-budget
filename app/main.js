// DompetKeluarga — perute hash, simpanan lokal, dan pengkabelan kontrol.
// Semua perubahan pengguna (rencana anggaran, pengeluaran, tujuan, tagihan,
// profil) tersimpan di penyimpanan lokal peramban dan langsung memperbarui
// semua halaman. Tidak ada jaringan: seluruh data ada di berkas situs.

// Tangkap error konsol ke window.__cdpErrors supaya skrip uji bisa membacanya.
window.__cdpErrors = [];
window.addEventListener('error', (e) => window.__cdpErrors.push(String(e.message)));
window.addEventListener('unhandledrejection', (e) => window.__cdpErrors.push('rejection: ' + String(e.reason)));

import { household, categories, expenses, months, goals, bills, benchmarks, sources } from './data.js';
import { ump2026, umpSource, compareWithUmp } from './extra-data.js';
import { pihpsSource, pihpsNumeric } from './food-prices.js';
import { basketTotals } from './basket.js';
import { split503020, monthsToReach, reachLabel, firstYearTotal, whatIfCut, compareText } from './calc.js';
import { fmt } from './charts.js';
import * as views from './views.js';

const KEY = 'dompetkeluarga-v1';
const TODAY = 26;
const app = document.getElementById('app');
let filter = '';

const seedCats = categories.map((c) => ({ ...c, userAdded: false }));
const seedExpenses = expenses.map((e, i) => ({ ...e, id: 'e' + (i + 1) }));

function seed() {
  // Salinan baru setiap kali: bila array/obek aslinya dipakai langsung,
  // perubahan pengguna (tambah pengeluaran, ubah rencana) akan menempel
  // pada benihnya dan tombol reset tidak lagi mengembalikan contoh awal.
  return {
    profile: {
      name: household.name,
      city: household.city,
      members: household.members,
      income: household.income,
    },
    cats: seedCats.map((c) => ({ ...c })),
    expenses: seedExpenses.map((e) => ({ ...e })),
    goals: goals.map((g) => ({ ...g })),
    bills: Object.fromEntries(bills.map((b) => [b.id, b.paid])),
  };
}

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return seed();
    const s = JSON.parse(raw);
    if (!s || !Array.isArray(s.cats) || !Array.isArray(s.expenses)) return seed();
    return s;
  } catch {
    return seed();
  }
}

let store = load();
function save() {
  localStorage.setItem(KEY, JSON.stringify(store));
}

function catLabel(id) {
  const c = store.cats.find((x) => x.id === id);
  return c ? c.label : id;
}

function context() {
  const actualByCat = store.cats.map((c) => ({
    ...c,
    actual: store.expenses.filter((e) => e.cat === c.id).reduce((a, e) => a + e.amount, 0),
  }));
  const planned = actualByCat.reduce((a, x) => a + x.planned, 0);
  const actual = actualByCat.reduce((a, x) => a + x.actual, 0);
  const saved = actualByCat.find((x) => x.id === 'tabungan')?.actual || 0;
  const sorted = [...store.expenses].sort((a, b) => (a.date < b.date ? -1 : 1));
  const biggest = [...store.expenses].sort((a, b) => b.amount - a.amount)[0] || { note: '-', amount: 0, date: '2026-11-01' };
  const counts = {};
  store.expenses.forEach((e) => {
    counts[e.cat] = (counts[e.cat] || 0) + 1;
  });
  const mostFrequent = catLabel(Object.entries(counts).sort((a, b) => b[1] - a[1])[0]?.[0] || '');
  return {
    household: { ...household, ...store.profile },
    categories: store.cats,
    expenses: sorted,
    goals: store.goals,
    bills: bills.map((b) => ({ ...b, paid: store.bills[b.id] ?? b.paid })),
    months,
    benchmarks,
    ump2026,
    sources: [...sources, umpSource, pihpsSource],
    today: TODAY,
    actualByCat,
    t: { income: store.profile.income, planned, actual, remaining: store.profile.income - actual, saved },
    totals: { actual },
    filter,
    biggest,
    mostFrequent,
    catLabel,
  };
}

const routes = [
  { re: /^#\/$/, view: views.dashboard },
  { re: /^#\/anggaran$/, view: views.budget },
  { re: /^#\/pengeluaran$/, view: views.expenses },
  { re: /^#\/tujuan$/, view: views.goals },
  { re: /^#\/tagihan$/, view: views.bills },
  { re: /^#\/laporan$/, view: views.reports },
  { re: /^#\/kalkulator$/, view: views.calculator },
  { re: /^#\/harga$/, view: views.prices },
  { re: /^#\/pengaturan$/, view: views.settings },
];

const titles = {
  '#/': 'DompetKeluarga — Anggaran Rumah Tangga',
  '#/anggaran': 'Anggaran Bulanan | DompetKeluarga',
  '#/pengeluaran': 'Catat Pengeluaran | DompetKeluarga',
  '#/tujuan': 'Tujuan Menabung | DompetKeluarga',
  '#/tagihan': 'Tagihan & Jatuh Tempo | DompetKeluarga',
  '#/laporan': 'Laporan & Wawasan | DompetKeluarga',
  '#/kalkulator': 'Kalkulator Anggaran | DompetKeluarga',
  '#/harga': 'Harga & Acuan | DompetKeluarga',
  '#/pengaturan': 'Profil Rumah Tangga | DompetKeluarga',
};

function render() {
  window.__shotReady = false;
  const hash = location.hash || '#/';
  const route = routes.find((r) => r.re.test(hash));
  const ctx = context();
  document.title = titles[hash] || 'DompetKeluarga — Anggaran Rumah Tangga';
  app.innerHTML = route ? route.view(ctx) : views.missing();
  document.querySelectorAll('nav a').forEach((a) => {
    a.classList.toggle('active', a.getAttribute('href') === hash || (hash === '#/' && a.getAttribute('href') === '#/'));
  });
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

function num(v, fallback = 0) {
  const n = Number(v);
  return Number.isFinite(n) && n >= 0 ? Math.round(n) : fallback;
}

function setText(id, text) {
  const el = document.getElementById(id);
  if (el) el.textContent = text;
}

function rateText(rate) {
  return String(rate).replace('.', ',');
}

// Hitung ulang ketiga alat kalkulator dari nilai input yang sedang tampil,
// tanpa me-render ulang halaman (supaya fokus tidak hilang saat mengetik).
function refreshCalculator() {
  const incomeEl = document.getElementById('calc-income');
  if (!incomeEl) return;
  const ctx = context();
  const income = num(incomeEl.value, ctx.household.income);
  const split = split503020(income);
  setText('calc-needs-val', fmt(split.needs));
  setText('calc-wants-val', fmt(split.wants));
  setText('calc-save-val', fmt(split.savings));
  setText('calc-compare', compareText(income, ctx.t.actual, ctx.t.saved));

  const goalEl = document.getElementById('calc-goal');
  const targetEl = document.getElementById('calc-target');
  const monthlyEl = document.getElementById('calc-monthly');
  if (goalEl && targetEl && monthlyEl) {
    const goal = ctx.goals.find((g) => g.id === goalEl.value) || ctx.goals[0];
    const target = num(targetEl.value, goal.target);
    const monthly = num(monthlyEl.value, goal.monthly);
    const months = monthsToReach(target, goal.saved, monthly);
    if (months === null) {
      setText('calc-plan-out', 'Isi iuran bulanan lebih dari Rp0 untuk menghitung.');
    } else if (months === 0) {
      setText('calc-plan-out', 'Target sudah tercapai.');
    } else {
      setText('calc-plan-out', `Tercapai dalam ${months} bulan — sekitar ${reachLabel(months)}.`);
    }
    setText(
      'calc-plan-year',
      `Dalam 12 bulan pertama terkumpul ${fmt(firstYearTotal(monthly))} lagi; total menjadi ${fmt(goal.saved + firstYearTotal(monthly))} dari target ${fmt(target)}.`,
    );
  }

  const catEl = document.getElementById('calc-cat');
  const cutEl = document.getElementById('calc-cut');
  if (catEl && cutEl) {
    const cut = num(cutEl.value, 0);
    const emergency = ctx.goals.find((g) => g.id === 'darurat') || ctx.goals[0];
    const r = whatIfCut(income, ctx.t.saved, cut, emergency.target, emergency.saved, emergency.monthly);
    setText(
      'calc-cut-out',
      `Tabungan bulanan naik dari ${fmt(ctx.t.saved)} menjadi ${fmt(r.newSaved)} — tingkat menabung ${rateText(r.newRate)}% dari penghasilan.`,
    );
    if (r.faster === null) {
      setText('calc-cut-eta', 'Dana darurat belum bisa dihitung tanpa iuran bulanan.');
    } else {
      setText(
        'calc-cut-eta',
        `Dana darurat (${fmt(emergency.saved)} dari ${fmt(emergency.target)}) tercapai ${r.faster} bulan lebih cepat: ${r.monthsAfter} bulan lagi, bukan ${r.monthsNow} bulan.`,
      );
    }
  }
}

// Perbarui kalimat perbandingan UMP saat provinsi di dropdown berubah.
function refreshUmp() {
  const sel = document.getElementById('ump-province');
  const out = document.getElementById('ump-result');
  if (!sel || !out) return;
  const ctx = context();
  const u = ump2026[num(sel.value, 0)] || ump2026[0];
  out.textContent = compareWithUmp(ctx.household.income, u.amount, ctx.benchmarks.susenas2026.total).sentence;
}

// Hitung ulang keranjang belanja mingguan dari jumlah yang sedang tampil
// di input, tanpa me-render ulang halaman (supaya fokus tidak hilang).
function refreshBasket() {
  const weekEl = document.getElementById('basket-week');
  if (!weekEl) return;
  const qty = {};
  document.querySelectorAll('[data-basket]').forEach((el) => {
    const q = Number(el.value);
    qty[el.dataset.basket] = Number.isFinite(q) && q > 0 ? q : 0;
  });
  const totals = basketTotals(pihpsNumeric, qty);
  setText('basket-week', fmt(totals.weekly));
  setText('basket-month', fmt(totals.monthly));
  pihpsNumeric.forEach((it) => {
    const q = qty[it.id] || 0;
    setText('basket-sub-' + it.id, fmt(Math.round(q * it.price)));
  });
}

// Tombol ☰ Menu di layar kecil: buka/tutup navigasi satu baris.
const navToggle = document.getElementById('nav-toggle');
const mainNav = document.getElementById('main-nav');
if (navToggle && mainNav) {
  navToggle.addEventListener('click', () => {
    const open = mainNav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  mainNav.addEventListener('click', (ev) => {
    if (ev.target.closest('a')) {
      mainNav.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    }
  });
}

app.addEventListener('submit', (ev) => {
  const form = ev.target.closest('form[data-form]');
  if (!form) return;
  ev.preventDefault();
  const fd = new FormData(form);
  const kind = form.dataset.form;
  if (kind === 'add-expense') {
    const amount = num(fd.get('amount'));
    const note = String(fd.get('note') || '').trim();
    const cat = String(fd.get('cat') || '');
    const date = String(fd.get('date') || '2026-11-26');
    if (amount > 0 && note && store.cats.some((c) => c.id === cat)) {
      store.expenses.push({ id: 'u' + Date.now(), date, cat, note, amount });
      save();
    }
  } else if (kind === 'add-cat') {
    const name = String(fd.get('name') || '').trim();
    const planned = num(fd.get('planned'));
    if (name) {
      const id = 'c' + Date.now();
      store.cats.push({ id, label: name, color: '#8a6d3b', planned, userAdded: true });
      save();
    }
  } else if (kind === 'add-goal') {
    const name = String(fd.get('name') || '').trim();
    const target = num(fd.get('target'));
    const monthly = num(fd.get('monthly'));
    if (name && target > 0 && monthly > 0) {
      store.goals.push({ id: 'g' + Date.now(), name, note: 'Tujuan baru', target, saved: 0, monthly });
      save();
    }
  } else if (kind === 'profile') {
    const name = String(fd.get('name') || '').trim();
    const city = String(fd.get('city') || '').trim();
    const members = Math.max(1, Math.min(12, num(fd.get('members'), 4)));
    const income = num(fd.get('income'));
    if (name && city && income > 0) {
      store.profile = { name, city, members, income };
      save();
    }
  }
  render();
});

app.addEventListener('input', (ev) => {
  if (ev.target.matches('[data-calc]')) refreshCalculator();
  if (ev.target.matches('[data-basket]')) refreshBasket();
});

app.addEventListener('change', (ev) => {
  const el = ev.target;
  if (el.matches('input[data-plan]')) {
    const cat = store.cats.find((c) => c.id === el.dataset.plan);
    if (cat) {
      cat.planned = num(el.value, cat.planned);
      save();
      render();
    }
  } else if (el.matches('select[data-filter]')) {
    filter = el.value;
    render();
  } else if (el.matches('select[data-calc="goal"]')) {
    const ctx = context();
    const goal = ctx.goals.find((g) => g.id === el.value) || ctx.goals[0];
    const targetEl = document.getElementById('calc-target');
    const monthlyEl = document.getElementById('calc-monthly');
    if (targetEl) targetEl.value = String(goal.target);
    if (monthlyEl) monthlyEl.value = String(goal.monthly);
    refreshCalculator();
  } else if (el.matches('select[data-calc="cat"]')) {
    refreshCalculator();
  } else if (el.matches('select[data-ump]')) {
    refreshUmp();
  }
});

app.addEventListener('click', (ev) => {
  const btn = ev.target.closest('[data-action]');
  if (!btn) return;
  const action = btn.dataset.action;
  if (action === 'del-expense') {
    store.expenses = store.expenses.filter((e) => e.id !== btn.dataset.id);
    save();
    render();
  } else if (action === 'del-cat') {
    const id = btn.dataset.id;
    store.cats = store.cats.filter((c) => c.id !== id);
    store.expenses = store.expenses.filter((e) => e.cat !== id);
    save();
    render();
  } else if (action === 'goal-add') {
    const g = store.goals.find((x) => x.id === btn.dataset.id);
    if (g) {
      g.saved = Math.min(g.target, g.saved + num(btn.dataset.amount, 0));
      save();
      render();
    }
  } else if (action === 'toggle-bill') {
    const id = btn.dataset.id;
    store.bills[id] = !store.bills[id];
    save();
    render();
  } else if (action === 'reset') {
    store = seed();
    save();
    filter = '';
    render();
  }
});

window.addEventListener('hashchange', render);
render();
