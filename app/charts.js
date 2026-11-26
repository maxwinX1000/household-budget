// Grafik SVG buatan tangan — tanpa pustaka. Empat jenis yang dipakai situs:
// donat (porsi kategori), batang berkelompok (pemasukan vs pengeluaran),
// garis (tren tabungan), dan batang horizontal (rencana vs terpakai).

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
  const r = size / 2 - 14;
  const ir = r * 0.58;
  let angle = -Math.PI / 2;
  let paths = '';
  for (const s of slices) {
    const frac = s.value / total;
    const a0 = angle;
    const a1 = angle + frac * Math.PI * 2;
    const large = frac > 0.5 ? 1 : 0;
    const x0 = cx + r * Math.cos(a0);
    const y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1);
    const y1 = cy + r * Math.sin(a1);
    const xi1 = cx + ir * Math.cos(a1);
    const yi1 = cy + ir * Math.sin(a1);
    const xi0 = cx + ir * Math.cos(a0);
    const yi0 = cy + ir * Math.sin(a0);
    if (frac >= 0.999) {
      paths += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${s.color}" stroke-width="${r - ir}" />`;
    } else if (frac > 0) {
      paths += `<path d="M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} L ${xi1.toFixed(1)} ${yi1.toFixed(1)} A ${ir} ${ir} 0 ${large} 0 ${xi0.toFixed(1)} ${yi0.toFixed(1)} Z" fill="${s.color}" />`;
    }
    angle = a1;
  }
  const pct = Math.round((slices[0] ? slices[0].value / total : 0) * 100);
  return `<svg viewBox="0 0 ${size} ${size}" role="img" aria-label="Diagram donat pengeluaran per kategori" class="chart">${paths}<text x="${cx}" y="${cy - 4}" text-anchor="middle" class="donut-big">${pct}%</text><text x="${cx}" y="${cy + 18}" text-anchor="middle" class="donut-small">kategori terbesar</text></svg>`;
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

export function groupBars(groups, labels, colors, width = 640, height = 260) {
  const max = Math.max(...groups.flatMap((g) => g.values), 1);
  const padL = 64;
  const padB = 28;
  const padT = 14;
  const innerW = width - padL - 12;
  const innerH = height - padT - padB;
  const slot = innerW / labels.length;
  const bw = Math.min(34, slot / (groups.length + 1));
  let bars = '';
  labels.forEach((lab, i) => {
    const x0 = padL + i * slot + (slot - bw * groups.length) / 2;
    groups.forEach((g, j) => {
      const h = (g.values[i] / max) * innerH;
      bars += `<rect x="${(x0 + j * bw).toFixed(1)}" y="${(padT + innerH - h).toFixed(1)}" width="${bw - 3}" height="${h.toFixed(1)}" fill="${g.color}" rx="3"><title>${esc(g.label)} ${esc(lab)}: ${fmt(g.values[i])}</title></rect>`;
    });
    bars += `<text x="${(padL + i * slot + slot / 2).toFixed(1)}" y="${height - 8}" text-anchor="middle" class="axis">${esc(lab)}</text>`;
  });
  const grid = [0, 0.5, 1].map((f) => {
    const y = padT + innerH * (1 - f);
    return `<line x1="${padL}" y1="${y}" x2="${width - 12}" y2="${y}" class="grid" /><text x="${padL - 8}" y="${y + 4}" text-anchor="end" class="axis">${fmtShort(max * f)}</text>`;
  }).join('');
  const keys = groups.map((g) => `<span class="key"><span class="swatch" style="background:${g.color}"></span>${esc(g.label)}</span>`).join('');
  return `<div class="chart-wrap"><svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Diagram batang pemasukan dan pengeluaran per bulan" class="chart">${grid}${bars}</svg><div class="keys">${keys}</div></div>`;
}

export function lineChart(points, labels, width = 640, height = 240) {
  const max = Math.max(...points, 1);
  const min = Math.min(...points, 0);
  const padL = 64;
  const padB = 28;
  const padT = 16;
  const innerW = width - padL - 12;
  const innerH = height - padT - padB;
  const span = max - min || 1;
  const xy = points.map((v, i) => [
    padL + (i / (points.length - 1)) * innerW,
    padT + innerH * (1 - (v - min) / span),
  ]);
  const path = xy.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ');
  const area = `${path} L ${xy[xy.length - 1][0].toFixed(1)} ${padT + innerH} L ${xy[0][0].toFixed(1)} ${padT + innerH} Z`;
  const dots = xy
    .map((p, i) => `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="4.5" class="dot" /><text x="${p[0].toFixed(1)}" y="${(p[1] + 18).toFixed(1)}" text-anchor="middle" class="axis">${fmtShort(points[i])}</text>`)
    .join('');
  const xlabels = labels.map((l, i) => `<text x="${xy[i][0].toFixed(1)}" y="${height - 8}" text-anchor="middle" class="axis">${esc(l)}</text>`).join('');
  const grid = [0, 0.5, 1].map((f) => {
    const y = padT + innerH * (1 - f);
    const val = min + span * f;
    // The top gridline's value is already shown by the highest dot's label,
    // so its own label is left out to avoid the two texts colliding.
    const label = f === 1 ? '' : `<text x="${padL - 8}" y="${y + 4}" text-anchor="end" class="axis">${fmtShort(val)}</text>`;
    return `<line x1="${padL}" y1="${y}" x2="${width - 12}" y2="${y}" class="grid" />${label}`;
  }).join('');
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Grafik garis tabungan per bulan" class="chart">${grid}<path d="${area}" class="area" /><path d="${path}" class="line" fill="none" />${dots}${xlabels}</svg>`;
}

export function hbars(rows, width = 640) {
  const max = Math.max(...rows.flatMap((r) => [r.planned, r.actual]), 1);
  const rowH = 58;
  const height = rows.length * rowH + 8;
  const labelW = 150;
  const barW = width - labelW - 90;
  let out = '';
  rows.forEach((r, i) => {
    const y = 8 + i * rowH;
    const pw = Math.max(2, (r.planned / max) * barW);
    const aw = Math.max(2, (r.actual / max) * barW);
    const over = r.actual > r.planned;
    out += `<text x="0" y="${y + 14}" class="hbar-label">${esc(r.label)}</text>`;
    out += `<rect x="${labelW}" y="${y}" width="${pw.toFixed(1)}" height="11" rx="3" class="hbar-plan" /><text x="${labelW + pw + 6}" y="${y + 11}" class="axis">${fmtShort(r.planned)}</text>`;
    out += `<rect x="${labelW}" y="${y + 19}" width="${aw.toFixed(1)}" height="11" rx="3" fill="${over ? '#d9552c' : r.color}" /><text x="${labelW + aw + 6}" y="${y + 30}" class="axis">${fmtShort(r.actual)}</text>`;
  });
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Perbandingan rencana dan terpakai per kategori" class="chart">${out}</svg>`;
}
