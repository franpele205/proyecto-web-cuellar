// Genera curvas de nivel, trazado y progresivas para el hero. Salida: TS con datos SVG.
// Uso: node scripts/generar-terreno.mjs lib/terreno.ts
import { writeFileSync } from "node:fs";
const W = 1440, H = 900, STEP = 10;
const g = (x, y, cx, cy, sx, sy, a) => a * Math.exp(-(((x - cx) / sx) ** 2 + ((y - cy) / sy) ** 2));
function z(x, y) {
  return (
    g(x, y, 1120, 250, 330, 230, 34) + // loma principal
    g(x, y, 1330, 600, 200, 160, 14) + // lomada secundaria
    g(x, y, 520, 120, 420, 180, 12) +  // meseta alta a la izquierda
    -g(x, y, 760, 560, 260, 200, 9) +  // bajo donde pasa el camino
    (H - y) * 0.012 +                  // pendiente general
    3.2 * Math.sin(x / 210 + y / 330) + 2.1 * Math.cos(x / 140 - y / 190) + 1.2 * Math.sin((x + 2 * y) / 95)
  );
}
const nx = Math.ceil(W / STEP) + 3, ny = Math.ceil(H / STEP) + 3, X0 = -STEP, Y0 = -STEP;
const F = []; for (let j = 0; j < ny; j++) { F[j] = []; for (let i = 0; i < nx; i++) F[j][i] = z(X0 + i * STEP, Y0 + j * STEP); }
let mn = Infinity, mx = -Infinity; for (const r of F) for (const v of r) { mn = Math.min(mn, v); mx = Math.max(mx, v); }
function iso(L) {
  const segs = [];
  const P = (i, j) => [X0 + i * STEP, Y0 + j * STEP];
  const lerp = (a, b, va, vb) => { const t = (L - va) / (vb - va); return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; };
  for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
    const v = [F[j][i], F[j][i + 1], F[j + 1][i + 1], F[j + 1][i]], p = [P(i, j), P(i + 1, j), P(i + 1, j + 1), P(i, j + 1)];
    const e = []; for (let k = 0; k < 4; k++) { const a = k, b = (k + 1) % 4; if ((v[a] < L) !== (v[b] < L)) e.push(lerp(p[a], p[b], v[a], v[b])); }
    if (e.length === 2) segs.push(e); else if (e.length === 4) { segs.push([e[0], e[1]]); segs.push([e[2], e[3]]); }
  }
  // unir segmentos en polilíneas
  const key = (q) => `${q[0].toFixed(2)},${q[1].toFixed(2)}`; const m = new Map();
  segs.forEach((s, n) => { for (const q of s) { const k = key(q); (m.get(k) || m.set(k, []).get(k)).push(n); } });
  const used = new Uint8Array(segs.length), lines = [];
  for (let n = 0; n < segs.length; n++) {
    if (used[n]) continue; used[n] = 1; let line = [segs[n][0], segs[n][1]];
    for (const dir of [1, 0]) {
      for (;;) {
        const end = dir ? line[line.length - 1] : line[0];
        const nb = (m.get(key(end)) || []).find((t) => !used[t]); if (nb === undefined) break; used[nb] = 1;
        const s = segs[nb]; const nxt = key(s[0]) === key(end) ? s[1] : s[0];
        if (dir) line.push(nxt);
        else line.unshift(nxt);
      }
    }
    lines.push(line);
  }
  return lines;
}
function rdp(pts, eps) {
  if (pts.length < 3) return pts; const [a, b] = [pts[0], pts[pts.length - 1]]; let dm = 0, idx = 0;
  for (let i = 1; i < pts.length - 1; i++) { const p = pts[i]; const d = Math.abs((b[1] - a[1]) * p[0] - (b[0] - a[0]) * p[1] + b[0] * a[1] - b[1] * a[0]) / (Math.hypot(b[1] - a[1], b[0] - a[0]) || 1); if (d > dm) { dm = d; idx = i; } }
  return dm > eps ? [...rdp(pts.slice(0, idx + 1), eps).slice(0, -1), ...rdp(pts.slice(idx), eps)] : [a, b];
}
// Catmull-Rom → Bézier para curvas suaves con pocos puntos
function toPath(pts, closed) {
  const r = (v) => Math.round(v);
  if (pts.length < 3) return `M${r(pts[0][0])} ${r(pts[0][1])}L${r(pts[1][0])} ${r(pts[1][1])}`;
  const P = closed ? [pts[pts.length - 2], ...pts, pts[1]] : [pts[0], ...pts, pts[pts.length - 1]];
  let d = `M${r(pts[0][0])} ${r(pts[0][1])}`;
  for (let i = 1; i < P.length - 2; i++) {
    const [p0, p1, p2, p3] = [P[i - 1], P[i], P[i + 1], P[i + 2]];
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6], c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += `C${r(c1[0])} ${r(c1[1])} ${r(c2[0])} ${r(c2[1])} ${r(p2[0])} ${r(p2[1])}`;
  }
  return d + (closed ? "Z" : "");
}
const BASE = 100, PASO = 2.5; // cota = BASE + nivel * PASO
const curvas = []; const cotas = [];
const n0 = Math.ceil(mn / 2.2), n1 = Math.floor(mx / 2.2);
for (let n = n0; n <= n1; n++) {
  const L = n * 2.2; const maestra = n % 5 === 0;
  for (const line of iso(L)) {
    const len = line.reduce((s, p, i) => (i ? s + Math.hypot(p[0] - line[i - 1][0], p[1] - line[i - 1][1]) : 0), 0);
    if (len < 140) continue;
    const closed = Math.hypot(line[0][0] - line.at(-1)[0], line[0][1] - line.at(-1)[1]) < 1;
    const s = rdp(line, 2.2);
    curvas.push({ d: toPath(s, closed), m: maestra, len });
    if (maestra && len > 600) {
      // cota en un punto visible dentro de la mitad derecha, lejos de los bordes
      const cand = line.filter((p) => p[0] > 900 && p[0] < 1380 && p[1] > 90 && p[1] < 780);
      if (cand.length) { const p = cand[Math.floor(cand.length / 2)]; cotas.push({ x: Math.round(p[0]), y: Math.round(p[1]), t: `+${(BASE + n * PASO).toFixed(2)}` }); }
    }
  }
}
// Trazado del camino: baja de arriba a la derecha y termina en x = 720, el centro,
// para empalmar con la ruta del pie a cualquier ancho (el SVG se ancla abajo y al centro).
const C = [[1520, 96], [1240, 150], [1180, 420], [1010, 560], [860, 680], [728, 770], [720, 900]];
function bez(t, p0, p1, p2, p3) { const u = 1 - t; return [0, 1].map((k) => u * u * u * p0[k] + 3 * u * u * t * p1[k] + 3 * u * t * t * p2[k] + t * t * t * p3[k]); }
const tr = []; for (let s = 0; s < 2; s++) { const [p0, p1, p2, p3] = C.slice(s * 3, s * 3 + 4); for (let i = 0; i <= 200; i++) tr.push(bez(i / 200, p0, p1, p2, p3)); }
const trazado = `M${C[0].join(" ")}C${C[1].join(" ")} ${C[2].join(" ")} ${C[3].join(" ")}C${C[4].join(" ")} ${C[5].join(" ")} ${C[6].join(" ")}`;
// progresivas cada 100 m (= 90 px), etiqueta cada 200 m
let acc = 0, next = 0, ticks = "", progs = [], km = 0;
for (let i = 1; i < tr.length; i++) {
  const [a, b] = [tr[i - 1], tr[i]]; const dl = Math.hypot(b[0] - a[0], b[1] - a[1]);
  while (acc + dl >= next) {
    const t = (next - acc) / dl; const p = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
    const nrm = [-(b[1] - a[1]) / dl, (b[0] - a[0]) / dl]; const big = km % 2 === 0; const h = big ? 9 : 5;
    if (p[0] < 1440 && p[1] < 880) {
      ticks += `M${Math.round(p[0] - nrm[0] * h)} ${Math.round(p[1] - nrm[1] * h)}L${Math.round(p[0] + nrm[0] * h)} ${Math.round(p[1] + nrm[1] * h)}`;
      if (big && km > 0) progs.push({ x: Math.round(p[0] + nrm[0] * 14), y: Math.round(p[1] + nrm[1] * 14 + 4), a: nrm[0] < 0 ? "end" : "start", t: `${Math.floor((km * 100) / 1000)}+${String((km * 100) % 1000).padStart(3, "0")}` });
    }
    km++; next += 90;
  }
  acc += dl;
}
const ts = `// Generado: curvas de nivel de un terreno inventado, el trazado del camino y sus progresivas.
// viewBox 0 0 1440 900. No editar a mano: regenerar con scripts/generar-terreno.mjs.
export const curvas: { d: string; m: boolean }[] = ${JSON.stringify(curvas.map(({ d, m }) => ({ d, m })))};
export const cotas = ${JSON.stringify(cotas.slice(0, 3))};
export const trazado = ${JSON.stringify(trazado)};
export const progresivasTicks = ${JSON.stringify(ticks)};
export const progresivas: { x: number; y: number; a: "start" | "end"; t: string }[] = ${JSON.stringify(progs)};
`;
writeFileSync(process.argv[2], ts);
console.log("curvas", curvas.length, "maestras", curvas.filter((c) => c.m).length, "cotas", cotas.length, "progs", progs.length, "bytes", ts.length);
