// Grafik SVG digambar tangan — tanpa pustaka grafik luar. Situs ini memakai
// empat bentuk: donat untuk porsi tiap kategori, garis untuk tren tabungan
// enam bulan, batang horizontal untuk rencana lawan terpakai, dan legenda
// daftar untuk donat. Semua angka ditulis langsung di atas grafik dengan
// huruf yang masih terbaca saat tangkapan layar diperkecil.
//
// Aturan yang dijaga di revisi round 3: tidak ada dua teks yang pernah
// bertumpuk. Setiap kategori di batang horizontal hanya punya SATU label
// nilai ("terpakai dari rencana"), dan setiap label titik di grafik garis
// memakai halo putih supaya garis tren tidak pernah melintasi teksnya.

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);

export function fmt(n) {
  return 'Rp' + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

export function fmtShort(n) {
  if (n >= 1000000) return 'Rp' + (n / 1000000).toFixed(1).replace('.', ',') + ' jt';
  if (n >= 1000) return 'Rp' + Math.round(n / 1000) + ' rb';
  return 'Rp' + Math.round(n);
}

export function donut(slices, size = 260) {
  const total = slices.reduce((a, s) => a + s.value, 0) || 1;
  const cx = size / 2;
  const cy = size / 2;
  const outer = size / 2 - 12;
  const inner = outer * 0.58;
  let angle = -Math.PI / 2;
  let pieces = '';
  for (const s of slices) {
    const share = s.value / total;
    const start = angle;
    const end = angle + share * Math.PI * 2;
    const wide = share > 0.5 ? 1 : 0;
    const ox0 = cx + outer * Math.cos(start);
    const oy0 = cy + outer * Math.sin(start);
    const ox1 = cx + outer * Math.cos(end);
    const oy1 = cy + outer * Math.sin(end);
    const ix1 = cx + inner * Math.cos(end);
    const iy1 = cy + inner * Math.sin(end);
    const ix0 = cx + inner * Math.cos(start);
    const iy0 = cy + inner * Math.sin(start);
    if (share >= 0.999) {
      pieces += `<circle cx="${cx}" cy="${cy}" r="${outer}" fill="none" stroke="${s.color}" stroke-width="${outer - inner}" />`;
    } else if (share > 0) {
      pieces += `<path d="M ${ox0.toFixed(1)} ${oy0.toFixed(1)} A ${outer} ${outer} 0 ${wide} 1 ${ox1.toFixed(1)} ${oy1.toFixed(1)} L ${ix1.toFixed(1)} ${iy1.toFixed(1)} A ${inner} ${inner} 0 ${wide} 0 ${ix0.toFixed(1)} ${iy0.toFixed(1)} Z" fill="${s.color}" />`;
    }
    angle = end;
  }
  const biggest = Math.round((slices[0] ? slices[0].value / total : 0) * 100);
  return `<svg viewBox="0 0 ${size} ${size}" role="img" aria-label="Diagram donat pengeluaran per kategori" class="chart">${pieces}<text x="${cx}" y="${cy - 2}" text-anchor="middle" class="donut-big">${biggest}%</text><text x="${cx}" y="${cy + 20}" text-anchor="middle" class="donut-small">terbesar</text></svg>`;
}

export function legend(slices) {
  const total = slices.reduce((a, s) => a + s.value, 0) || 1;
  return `<ul class="legend">${slices
    .map(
      (s) =>
        `<li><span class="swatch" style="background:${s.color}"></span>${esc(s.label)} <b>${fmt(s.value)}</b> <span class="muted">${Math.round((s.value / total) * 100)}%</span></li>`,
    )
    .join('')}</ul>`;
}

// Grafik garis dengan label nilai di tiap titik. Label diberi halo putih
// (lihat .vlab di style.css) supaya garis tren yang lewat di belakang
// teks tidak merusak keterbacaan. Bila ruas garis berikutnya menanjak
// tajam dari titik ini, label digeser ke kiri titik (anchor "end") supaya
// ruas yang menanjak tidak memotong teks; kalau tidak, label duduk
// di tengah di atas titik seperti biasa.
export function lineChart(points, labels, width = 640, height = 240) {
  const top = Math.max(...points, 1);
  const bottom = Math.min(...points, 0);
  const padL = 16;
  const padB = 26;
  const padT = 30;
  const innerW = width - padL - 12;
  const innerH = height - padT - padB;
  const span = top - bottom || 1;
  const xy = points.map((v, i) => [
    padL + (i / (points.length - 1)) * innerW,
    padT + innerH * (1 - (v - bottom) / span),
  ]);
  const path = xy.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ');
  const area = `${path} L ${xy[xy.length - 1][0].toFixed(1)} ${padT + innerH} L ${xy[0][0].toFixed(1)} ${padT + innerH} Z`;
  const dots = xy
    .map((p, i) => {
      const climbsNext = i < points.length - 1 && points[i + 1] - points[i] > span * 0.12;
      // Label tepi tidak boleh keluar dari viewBox: titik pertama rata
      // kiri, titik terakhir rata kanan; titik tengah yang ruas
      // berikutnya menanjak digeser ke kiri titik.
      const anchor = i === 0 ? 'start' : i === points.length - 1 ? 'end' : climbsNext ? 'end' : 'middle';
      const lx = i === 0 ? p[0] : i === points.length - 1 ? p[0] : climbsNext ? p[0] - 8 : p[0];
      return `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="4.5" class="dot" /><text x="${lx.toFixed(1)}" y="${(p[1] - 10).toFixed(1)}" text-anchor="${anchor}" class="vlab">${fmtShort(points[i])}</text>`;
    })
    .join('');
  const xlabels = labels.map((l, i) => `<text x="${xy[i][0].toFixed(1)}" y="${height - 8}" text-anchor="middle" class="axis">${esc(l)}</text>`).join('');
  const grid = [0, 0.5, 1].map((f) => {
    const y = padT + innerH * (1 - f);
    return `<line x1="${padL}" y1="${y}" x2="${width - 12}" y2="${y}" class="grid" />`;
  }).join('');
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Grafik garis tabungan per bulan" class="chart">${grid}<path d="${area}" class="area" /><path d="${path}" class="line" fill="none" />${dots}${xlabels}</svg>`;
}

// Batang horizontal rencana lawan terpakai, rapat (round 4). Satu baris per
// kategori memuat dua batang tipis — abu-abu di atas untuk rencana, warna
// kategori di bawah untuk terpakai (koral bila terpakai melewati rencana) —
// dan hanya SATU label nilai per kategori, "Rp2,7 jt dari Rp2,9 jt", yang
// duduk di ujung batang yang lebih panjang. Baris 30 px (batang 10 px,
// jarak 5 px) supaya delapan kategori muat setinggi kartu donat di
// sebelahnya tanpa huruf mengecil: label tetap 17 px di viewBox, terbaca
// ~12 px saat tangkapan diperkecil ke 768 px.
//
// Lebar kolom label TIDAK tetap: dihitung dari label terpanjang yang
// masuk, 9,5 px per huruf + 8 px jeda. Label terpanjang di dasbor
// ("Hiburan & makan di luar", 23 huruf) butuh ~227 px; kolom 150 px
// di round 4 membuat batang menimpa ujung label panjang. Dengan kolom
// yang mengukur label, batang selalu mulai setelah teks selesai.
export function hbars(rows, width = 700, rowH = 30) {
  const cap = Math.max(...rows.flatMap((r) => [r.planned, r.actual]), 1);
  const textW = Math.max(150, ...rows.map((r) => Math.ceil(r.label.length * 9.5) + 8));
  const trackW = width - textW - 190;
  const height = rows.length * rowH + 8;
  const bars = rows.map((r, i) => {
    const y = 8 + i * rowH;
    const planW = Math.max(2, (r.planned / cap) * trackW);
    const realW = Math.max(2, (r.actual / cap) * trackW);
    const over = r.actual > r.planned;
    const valX = textW + Math.max(planW, realW) + 8;
    const tone = over ? '#d9552c' : r.color;
    return `<rect x="${textW}" y="${y + 2}" width="${planW.toFixed(1)}" height="10" rx="3" class="hbar-plan" /><rect x="${textW}" y="${y + 15}" width="${realW.toFixed(1)}" height="10" rx="3" fill="${tone}" /><text x="${valX.toFixed(1)}" y="${y + 19}" class="hbar-val"><tspan${over ? ' fill="#d9552c" font-weight="700"' : ''}>${fmtShort(r.actual)}</tspan> dari ${fmtShort(r.planned)}</text><text x="0" y="${y + 19}" class="hbar-label">${esc(r.label)}</text>`;
  });
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Perbandingan rencana dan terpakai per kategori" class="chart">${bars.join('')}</svg>`;
}
