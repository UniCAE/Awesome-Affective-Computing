import { $, el, seg, btn, icon, slider, chart, rng, S, img, calm, clamp } from "./kit.js";
/* Every emotion is a mixture of small groups: different scenes that express it. The exact score of the mixture replaces a trained network. */
const EM = ["contentment", "sadness", "excitement", "fear"], C = { contentment: [[1.05, -.55, .2], [1.55, -1.25, .2], [.45, -1.3, .2], [.35, -.35, .2]], sadness: [[-.95, -.6, .2], [-1.6, -1.05, .2], [-.75, -1.45, .2], [-.3, -.45, .2]], excitement: [[.95, .75, .2], [1.6, 1.15, .2], [.8, 1.5, .2], [.3, .4, .2]], fear: [[-1.05, .7, .2], [-1.6, 1.3, .2], [-.65, 1.45, .2], [-.35, .35, .2]] }, ALL = EM.flatMap(e => C[e]), T = 46, F = 4, N = 240;
export const tasks = [
  { t: "Generate without guidance (w = 0). How many samples carry the requested emotion?", a: "About a quarter, because the unconditional model draws from all four emotions alike." },
  { t: "Find the smallest w at which 99% of the samples are recognized as the target.", a: "Little more than w = 1 is enough. The groups near the center, whose emotion is least obvious, are the first to be given up." },
  { t: "Push w until diversity falls below 60%.", a: "The samples crowd into the corner that no other emotion shares. The classifier is satisfied and the pictures repeat themselves." }
];
export const facts = [
  { id: "4.3.2-11", t: "Classifier-free guidance combines a conditional and an unconditional prediction. The scale w trades diversity against sample quality." },
  { id: "4.3.2-12", t: "DiffuseStyleGesture uses this guidance to vary the strength of a style, and EmoDubber scales the gradients of an emotion classifier." },
  { id: "6.2.1-18", t: "An intensity value depends on the ranking function, guidance weight, or pseudo-label behind it, and equal values from two systems need not sound equally strong." }
];
export const note = "The space has two dimensions instead of a million, and we wrote down the distribution of the data, so that the exact noise prediction is known and no network has to be trained. The four pictures only name the regions. The sampler, the noise schedule, and the guidance formula are the usual ones.";
const ab = t => { const f = x => Math.cos((x / T + .008) / 1.008 * Math.PI / 2) ** 2; return clamp(f(t) / f(0), 1e-4, 1); };
function eps(x, y, a, M) { let z = 0, gx = 0, gy = 0, m = -1e9; const s = Math.sqrt(a), L = M.map(([mx, my, sd]) => { const v = a * sd * sd + 1 - a, dx = x - s * mx, dy = y - s * my; const l = -Math.log(v) - (dx * dx + dy * dy) / (2 * v); m = Math.max(m, l); return [l, dx / v, dy / v]; }); for (const [l, dx, dy] of L) { const p = Math.exp(l - m); z += p; gx += p * dx; gy += p * dy; } const k = Math.sqrt(1 - a) / z; return [gx * k, gy * k]; }
function sample(e, w, n, seed, keep) { const u = rng(seed), P = Array.from({ length: n }, () => [u.n(), u.n()]), H = keep ? [P.map(p => [...p])] : null; for (let q = T * F; q > 0; q--) { const a = ab(q / F), b = ab((q - 1) / F); for (const p of P) { const c = eps(p[0], p[1], a, C[e]), o = w === 1 ? c : eps(p[0], p[1], a, ALL); for (let i = 0; i < 2; i++) { const g = o[i] + w * (c[i] - o[i]), x0 = clamp((p[i] - Math.sqrt(1 - a) * g) / Math.sqrt(a), -2.6, 2.6); p[i] = Math.sqrt(b) * x0 + Math.sqrt(1 - b) * (p[i] - Math.sqrt(a) * x0) / Math.sqrt(1 - a); } } if (keep && q % F === 1) H.push(P.map(p => [...p])); } return keep ? H : P; }
const lp = (x, y, M) => M.reduce((s, [a, b, d]) => s + Math.exp(-((x - a) ** 2 + (y - b) ** 2) / (2 * d * d)) / (d * d), 0) + 1e-30;
const spread = P => { let s = 0, k = 0; for (let i = 0; i < P.length; i += 2) for (let j = 1; j < P.length; j += 7) { s += Math.hypot(P[i][0] - P[j][0], P[i][1] - P[j][1]); k++; } return s / k; };
function real(e) { const u = rng(4); return Array.from({ length: N }, () => { const c = u.pick(C[e]); return [c[0] + u.n() * c[2], c[1] + u.n() * c[2]]; }); }
export default function (body, api) {
  let e = "sadness", w = 1, H = null, run = 0, seed = 2; const g = el("div", { className: "g2" }), L = el("div", { className: "ctl" }), R = el("div", { className: "ctl" }), box = el("div", { className: "gmap" }), cv = el("canvas", { width: 640, height: 640, role: "img", "aria-label": "Samples moving from noise to data" }); g.append(L, R); body.append(g);
  const B = 2.75, X = x => (x + B) / (2 * B) * 640, Y = y => (B - y) / (2 * B) * 640;
  EM.forEach(k => box.append(el("figure", { className: "gq " + k, html: `<img src="${img("lake-" + k)}" alt=""><figcaption>${k}</figcaption>` }))); box.append(cv); const tm = slider({ label: "Denoising step", min: 0, max: T, step: 1, value: 0, fmt: v => `${v} of ${T}`, ends: ["noise", "sample"], on: v => { run++; draw(v); } }); L.append(box, tm.el);
  const ws = slider({ label: "Guidance scale w", min: 0, max: 8, step: .25, value: 1, fmt: v => v.toFixed(2), ends: ["unconditional", "strongly guided"], on: v => { w = v; stats(); prep(); draw(T); tm.set(T); } }), out = el("dl", { className: "mets two" });
  R.append(seg({ label: "Requested emotion", options: EM.map(k => [k, k]), value: e, on: v => { e = v; curve(); stats(); go(); } }).el, ws.el, el("div", { className: "row" }, btn(icon("play") + "Generate 240 samples", go, "main"), btn("New noise", () => { seed++; go(); })), out);
  const hC = el("div"); hC.append(el("h4", { textContent: "The price of a stronger push" })); R.append(hC); const Ch = chart(hC, { w: 520, h: 262, x: { min: 0, max: 8, ticks: [0, 2, 4, 6, 8], label: "guidance scale w" }, y: { min: 0, max: 100, ticks: [0, 25, 50, 75, 100], label: "%", fmt: v => Math.round(v) }, label: "Target recognized and diversity against the guidance scale" });
  const memo = {}, val = (e, w) => memo[e + w] ??= (() => { const P = sample(e, w, N, 77), d = spread(real(e)); return [100 * P.filter(p => EM.every(k => k === e || lp(p[0], p[1], C[e]) >= lp(p[0], p[1], C[k]))).length / N, Math.min(100, 100 * spread(P) / d)]; })();
  const curve = () => { const xs = [0, .5, 1, 1.5, 2, 3, 4, 5, 6, 7, 8]; Ch.draw([{ name: "recognized", color: S[0], pts: xs.map(x => [x, val(e, x)[0]]) }, { name: "diversity", color: S[1], pts: xs.map(x => [x, Math.min(100, val(e, x)[1])]) }], w); };
  function stats() { const [a, d] = val(e, w); out.innerHTML = `<div><dd>${a.toFixed(0)}%</dd><dt>Recognized as ${e}<small>by the ideal classifier</small></dt></div><div><dd>${d.toFixed(0)}%</dd><dt>Diversity<small>mean distance between samples, relative to real data, at most 100</small></dt></div>`; curve(); }
  const judge = () => { const [a, d] = val(e, w); if (w === 0) api.solve(1); if (a >= 99 && w <= 2.5) api.solve(2); if (d < 60 && w > 1) api.solve(3); };
  const prep = () => (H = sample(e, w, N, seed, true));
  async function go() { const me = ++run; prep(); for (let t = calm ? T : 0; t <= T; t++) { if (me !== run) return; tm.set(t); draw(t); await new Promise(r => setTimeout(r, t < 8 ? 26 : 42)); } judge(); }
  function draw(t) {
    if (!H) prep(); const c = cv.getContext("2d"), cs = getComputedStyle(cv), col = cs.getPropertyValue("--s1"), ink = cs.getPropertyValue("--card"); c.clearRect(0, 0, 640, 640); ALL.forEach(([x, y, s]) => { const mine = C[e].some(k => k[0] === x && k[1] === y); [2.2, 1.3].forEach(k => { c.beginPath(); c.arc(X(x), Y(y), k * s / (2 * B) * 640, 0, 7); c.fillStyle = mine ? "rgba(255,255,255,.42)" : "rgba(255,255,255,.17)"; c.fill(); }); });
    if (t > 0) { c.lineWidth = 1; c.strokeStyle = col; c.globalAlpha = .13; for (let i = 0; i < N; i += 2) { c.beginPath(); for (let k = Math.max(0, t - 14); k <= t; k++) { const p = H[k][i]; c.lineTo(X(p[0]), Y(p[1])); } c.stroke(); } c.globalAlpha = 1; }
    H[t].forEach(p => { c.beginPath(); c.arc(X(p[0]), Y(p[1]), 5, 0, 7); c.fillStyle = col; c.fill(); c.lineWidth = 1.6; c.strokeStyle = ink; c.stroke(); });
  }
  stats(); go();
}
