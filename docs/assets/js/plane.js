/* The plane of valence and arousal, used by the story and by several experiments. */
import { el, clamp } from "./core.js";
export const EMO = {
  joy: [.78, .48], excitement: [.62, .84], contentment: [.66, -.42], relief: [.44, -.3], relaxed: [.46, -.72], neutral: [0, 0], surprise: [.12, .74],
  worry: [-.42, .4], fear: [-.66, .72], anger: [-.74, .82], sarcasm: [-.34, .12], disappointed: [-.5, -.16], sadness: [-.72, -.4], fatigue: [-.24, -.78]
};
export const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
export const nearest = (p, set = Object.keys(EMO)) => set.map(k => [k, dist(p, EMO[k])]).sort((a, b) => a[1] - b[1]);
const NS = "http://www.w3.org/2000/svg";
export const svg = (t, a = {}, ...k) => { const e = document.createElementNS(NS, t); for (const [n, v] of Object.entries(a)) e.setAttribute(n, v); e.append(...k); return e; };
/* pick(point) is called on click, drag and arrow keys */
export function plane(host, { pick, names = [], label = "Plane of valence and arousal", value, live = false } = {}) {
  const S = 400, m = 34, X = v => m + (v + 1) / 2 * (S - 2 * m), Y = a => S - m - (a + 1) / 2 * (S - 2 * m);
  const g = svg("svg", { viewBox: `0 0 ${S} ${S}`, class: "plane", role: "application", tabindex: 0, "aria-label": label + ". Use the arrow keys to move and Enter to set." });
  g.append(svg("rect", { x: m, y: m, width: S - 2 * m, height: S - 2 * m, rx: 6, fill: "var(--tint)" }), svg("line", { x1: m, x2: S - m, y1: S / 2, y2: S / 2, stroke: "var(--rule-2)" }), svg("line", { y1: m, y2: S - m, x1: S / 2, x2: S / 2, stroke: "var(--rule-2)" }));
  const T = (x, y, t, a = "middle", r) => { const e = svg("text", { x, y, "text-anchor": a, "font-size": 14.5, fill: "var(--ink-2)", "font-family": "var(--sans)" }); if (r) e.setAttribute("transform", `rotate(${r} ${x} ${y})`); e.textContent = t; return e; };
  let ax; g.append(T(m, S - 11, "unpleasant", "start"), T(S - m, S - 11, "pleasant", "end"), T(S / 2, S - 11, "valence"), ...(ax = [T(S / 2, 22, "excited"), T(20, S / 2, "arousal", "middle", -90), T(S / 2 + 24, S - m - 7, "calm")]));
  const under = svg("g"), over = svg("g"), cur = svg("circle", { r: 9, fill: "var(--p)", stroke: "var(--card)", "stroke-width": 2.5, opacity: 0 }); g.append(under, over, cur);
  names.forEach(k => { const t = T(X(EMO[k][0]), Y(EMO[k][1]) + 5, k === "disappointed" ? "disappointment" : k === "relaxed" ? "relaxation" : k); t.setAttribute("fill", "var(--ink-3)"); t.setAttribute("font-style", "italic"); t.setAttribute("font-family", "var(--serif)"); under.append(t); });
  let p = value || [0, 0], down = false; const at = e => { const r = g.getBoundingClientRect(); return [clamp(((e.clientX - r.left) / r.width * S - m) / (S - 2 * m) * 2 - 1, -1, 1), clamp(1 - ((e.clientY - r.top) / r.height * S - m) / (S - 2 * m) * 2, -1, 1)]; };
  const set = (q, call = true, final = true) => { p = q; cur.setAttribute("cx", X(q[0])); cur.setAttribute("cy", Y(q[1])); cur.setAttribute("opacity", 1); if (call) pick?.(q, final); };
  g.addEventListener("pointerdown", e => { if (g.dataset.off) return; down = true; g.setPointerCapture(e.pointerId); set(at(e), live, false); }); g.addEventListener("pointermove", e => { if (down) set(at(e), live, false); }); g.addEventListener("pointerup", e => { if (down) { down = false; set(at(e), true, true); } });
  g.addEventListener("keydown", e => { const d = { ArrowLeft: [-.1, 0], ArrowRight: [.1, 0], ArrowUp: [0, .1], ArrowDown: [0, -.1] }[e.key]; if (d) { e.preventDefault(); set([clamp(p[0] + d[0], -1, 1), clamp(p[1] + d[1], -1, 1)], live, live); } if (e.key === "Enter") set(p); });
  g.style.touchAction = "none"; if (value) set(value, false); host.append(g);
  return { el: g, X, Y, under, over, axis: (...t) => t.forEach((x, i) => (ax[i].textContent = x)), set: q => set(q, false), hide: () => cur.setAttribute("opacity", 0), get value() { return p; }, off: b => (b ? (g.dataset.off = 1) : delete g.dataset.off),
    trail(pts, target) {
      over.replaceChildren(); pts.forEach((q, i) => { if (i) { const a = pts[i - 1], L = dist(a, q); if (L > .1) { const s = .055 / L; over.append(svg("line", { x1: X(a[0] + (q[0] - a[0]) * s), y1: Y(a[1] + (q[1] - a[1]) * s), x2: X(q[0] - (q[0] - a[0]) * s), y2: Y(q[1] - (q[1] - a[1]) * s), stroke: "var(--p)", "stroke-width": 2, opacity: .45 })); } } over.append(svg("circle", { cx: X(q[0]), cy: Y(q[1]), r: 11, fill: "var(--card)", stroke: "var(--p)", "stroke-width": 2 })); const t = T(X(q[0]), Y(q[1]) + 5, String(i + 1)); t.setAttribute("fill", "var(--p)"); t.setAttribute("font-weight", 600); over.append(t); });
      if (target) over.append(svg("circle", { cx: X(target[0]), cy: Y(target[1]), r: 13, fill: "var(--aff)", stroke: "var(--card)", "stroke-width": 2.5 }));
    } };
}
