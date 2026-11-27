// Grafik SVG buatan tangan — tanpa pustaka. Empat bentuk yang dipakai situs:
// donat (porsi tiap kategori), batang berkelompok (pemasukan lawan
// pengeluaran), garis (tren tabungan bulanan), dan batang horizontal
// (rencana lawan terpakai per kategori). Semua angka ditulis langsung pada
// grafiknya dengan huruf yang cukup besar untuk dibaca di tangkapan layar.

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
    .map((p, i) => `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="4.5" class="dot" /><text x="${p[0].toFixed(1)}" y="${(p[1] - 10).toFixed(1)}" text-anchor="middle" class="vlab">${fmtShort(points[i])}</text>`)
    .join('');
  const xlabels = labels.map((l, i) => `<text x="${xy[i][0].toFixed(1)}" y="${height - 8}" text-anchor="middle" class="axis">${esc(l)}</text>`).join('');
  const grid = [0, 0.5, 1].map((f) => {
    const y = padT + innerH * (1 - f);
    return `<line x1="${padL}" y1="${y}" x2="${width - 12}" y2="${y}" class="grid" />`;
  }).join('');
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Grafik garis tabungan per bulan" class="chart">${grid}<path d="${area}" class="area" /><path d="${path}" class="line" fill="none" />${dots}${xlabels}</svg>`;
}

export function hbars(rows, width = 640, rowH = 40) {
  const top = Math.max(...rows.flatMap((r) => [r.planned, r.actual]), 1);
  const height = rows.length * rowH + 8;
  const labelW = 160;
  const barW = width - labelW - 96;
  let out = '';
  rows.forEach((r, i) => {
    const y = 8 + i * rowH;
    const pw = Math.max(2, (r.planned / top) * barW);
    const aw = Math.max(2, (r.actual / top) * barW);
    const over = r.actual > r.planned;
    out += `<rect x="${labelW}" y="${y}" width="${pw.toFixed(1)}" height="10" rx="3" class="hbar-plan" /><text x="${labelW + pw + 6}" y="${y + 9}" class="hbar-val">${fmtShort(r.planned)}</text>`;
    out += `<rect x="${labelW}" y="${y + 24}" width="${aw.toFixed(1)}" height="10" rx="3" fill="${over ? '#d9552c' : r.color}" /><text x="${labelW + aw + 6}" y="${y + 33}" class="hbar-val">${fmtShort(r.actual)}</text>`;
    out += `<text x="0" y="${y + 15}" class="hbar-label">${esc(r.label)}</text>`;
  });
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Perbandingan rencana dan terpakai per kategori" class="chart">${out}</svg>`;
}
