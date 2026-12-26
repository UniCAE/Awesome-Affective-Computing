/* All works as dots: year on the horizontal axis, one row for each pillar. */
import { $, el, esc, load, css } from "./core.js";
export const PIL = s => ({ 5: "und", 6: "gen", 7: "uni", 8: "int" }[String(s).split(".")[0]] || "fnd");
export const PNAME = { und: "Understanding", gen: "Generation", uni: "Unified systems", int: "Interaction", fnd: "Foundations and applications" };
export async function dots(host, open) {
  const W = await load("works"), cv = el("canvas", { tabIndex: 0 }), tip = el("div", { className: "tip", hidden: true }); cv.setAttribute("role", "img"); cv.setAttribute("aria-label", "All works of the survey by year and pillar"); host.append(cv, tip);
  const g = cv.getContext("2d"), rows = ["gen", "und", "uni", "int", "fnd"]; let P = [], on = null, on2 = null, k = 1;
  const yr = y => (y < 2010 ? 0 : Math.min(y, 2026) - 2009), N = 18;
  function lay() {
    const w = host.clientWidth, small = w < 700, d = Math.min(2, devicePixelRatio || 1); k = d; P = [];
    const L = small ? 0 : 0, cw = (w - L) / N, cnt = {}; W.forEach(o => { const c = PIL(o.s) + yr(o.y); (cnt[c] ??= []).push(o); });
    const r = small ? 2.7 : 4.2, per = Math.max(2, Math.floor((cw - (small ? 1 : 7)) / (r * 2 + 1.2)));
    const need = rows.map(q => Math.max(...Array.from({ length: N }, (_, i) => Math.ceil((cnt[q + i]?.length || 0) / per)))), tot = need.reduce((a, b) => a + b, 0), gap = 42, step = r * 2 + (small ? .5 : 1.4), H = Math.round(26 + tot * step + gap * (rows.length - 1) + 42); cv.width = w * d; cv.height = H * d; cv.style.height = H + "px"; let y = 26;
    lay.rows = []; rows.forEach((q, j) => { const h = need[j] * step; lay.rows.push([q, y - 11, y + h + r + 3]); for (let i = 0; i < N; i++) (cnt[q + i] || []).forEach((o, n) => P.push({ o, q, r, x: L + i * cw + cw / 2 + ((n % per) - (Math.min(per, cnt[q + i].length) - 1) / 2) * (r * 2 + 1.2), y: y + h - Math.floor(n / per) * step })); y += h + gap; });
    lay.cw = cw; lay.H = H; lay.w = w; lay.small = small; draw();
  }
  function draw() {
    if (!lay.rows) return;
    g.setTransform(k, 0, 0, k, 0, 0); g.clearRect(0, 0, lay.w, lay.H); const C = Object.fromEntries(rows.map(q => [q, css("--" + q)])); g.font = `15px "Survey Sans",sans-serif`;
    P.forEach(p => { g.globalAlpha = on2 && p.q !== on2 ? .16 : .86; g.fillStyle = C[p.q]; g.beginPath(); g.arc(p.x, p.y, p === on ? p.r * 1.9 : p.r, 0, 7); g.fill(); }); g.globalAlpha = 1;
    lay.rows.forEach(([q, y, b]) => { g.fillStyle = css("--rule"); g.fillRect(0, Math.round(b), lay.w, 1); g.fillStyle = C[q]; g.font = `600 ${lay.small ? 14 : 16}px "Survey Sans",sans-serif`; g.textAlign = "left"; g.fillText(PNAME[q], 0, y); });
    g.fillStyle = css("--ink-3"); g.font = `${lay.small ? 12.5 : 15}px "Survey Sans",sans-serif`; g.textAlign = "center"; for (let i = 0; i < N; i++) if (!lay.small || i % 4 === 0) g.fillText(i ? 2009 + i : lay.small ? "<2010" : "before 2010", Math.max(lay.small ? 18 : 38, i * lay.cw + lay.cw / 2), lay.H - 5);
  }
  const at = e => { const r = cv.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top; let b = null, m = 13; for (const p of P) { const d = Math.hypot(p.x - x, p.y - y); if (d < m) { m = d; b = p; } } return b; };
  cv.onpointermove = e => { const b = at(e); if (b === on) return; on = b; draw(); tip.hidden = !b; if (b) { tip.innerHTML = `<b>${esc(b.o.t)}</b>${esc(b.o.b)}, ${esc(b.o.v)}${String(b.o.v).includes(b.o.y) ? "" : " " + b.o.y}`; tip.style.left = Math.min(b.x + 14, lay.w - tip.offsetWidth - 4) + "px"; tip.style.top = b.y + 16 + "px"; } };
  cv.onpointerleave = () => { on = null; tip.hidden = true; draw(); }; cv.onclick = e => { const b = at(e); if (b) open(b.o); };
  let lw = 0; new ResizeObserver(() => { if (host.clientWidth !== lw) { lw = host.clientWidth; requestAnimationFrame(lay); } }).observe(host); document.addEventListener("theme", draw); document.fonts?.ready.then(draw);
  return { only(q) { on2 = q; draw(); } };
}
