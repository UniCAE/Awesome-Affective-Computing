/* The frame of every experiment: the question, the instrument, tasks that check themselves, and the way back to the text. */
import { $, $$, base, el, esc, icon, load, store, clamp } from "../core.js";
import { stopAll } from "../sound.js";
import { svg } from "../plane.js";
export { $, $$, base, el, esc, icon, load, store, clamp, svg };
export const img = n => `${base}assets/img/${n}.webp`;
export const S = [1, 2, 3, 4].map(i => `var(--s${i})`);
export const mean = a => a.reduce((s, x) => s + x, 0) / (a.length || 1);
export const sleep = ms => new Promise(r => setTimeout(r, ms));
export const calm = matchMedia("(prefers-reduced-motion:reduce)").matches;
export function rng(seed = 1) { let a = seed >>> 0; const u = () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; u.n = () => Math.sqrt(-2 * Math.log(u() + 1e-12)) * Math.cos(6.283185 * u()); u.pick = a => a[Math.floor(u() * a.length)]; u.mix = a => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(u() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; }; return u; }

/* ---- controls */
export function slider({ label, min = 0, max = 1, step = .01, value = 0, fmt = v => v, ends, on }) {
  const i = el("input", { type: "range" }), o = el("output"), b = el("label", { className: "sl" }); i.min = min; i.max = max; i.step = step; i.value = value;
  const show = () => { o.textContent = fmt(+i.value); i.style.setProperty("--f", (i.value - min) / (max - min) * 100 + "%"); };
  b.append(el("span", { className: "sh" }, el("b", { textContent: label }), o), i); if (ends) b.append(el("span", { className: "se" }, ...ends.map(t => el("span", { textContent: t }))));
  i.oninput = () => { show(); on?.(+i.value); }; show();
  return { el: b, input: i, get value() { return +i.value; }, set(v, call = false) { i.value = v; show(); if (call) on?.(+i.value); } };
}
export function seg({ label, options, value, on, grid }) {
  const g = el("div", { className: "sg" + (grid ? " gd" : ""), role: "group", "aria-label": label || "" }), s = el("span", { className: "seg" }); if (label) g.append(el("b", { textContent: label }));
  const B = options.map(([v, t]) => { const b = el("button", { type: "button", textContent: t, onclick: () => { set(v); on?.(v); } }); b.v = v; s.append(b); return b; }); g.append(s);
  let cur; const set = v => { cur = v; B.forEach(b => b.setAttribute("aria-pressed", b.v === v)); }; set(value);
  return { el: g, set, get value() { return cur; } };
}
export function check({ label, value = false, on }) { const i = el("input", { type: "checkbox", checked: value, onchange: () => on?.(i.checked) }); return { el: el("label", { className: "ck" }, i, " " + label), get value() { return i.checked; }, set(v) { i.checked = v; } }; }
export const btn = (html, onclick, cls = "") => el("button", { type: "button", className: "btn " + cls, html, onclick });

/* ---- line chart with crosshair, keyboard, direct labels and a table view. series: [{name,color,pts:[[x,y]],dash}] */
export function chart(host, { x, y, w = 640, h = 300, label = "" }) {
  const cw = host.clientWidth; if (cw > 240) { h = Math.max(240, Math.round(h * Math.min(1, cw / w))); w = cw; }
  const slim = w < 500, m = { l: 58, r: slim ? 14 : 128, t: 14, b: 46 }, X = v => m.l + (v - x.min) / (x.max - x.min) * (w - m.l - m.r), Y = v => h - m.b - (v - y.min) / (y.max - y.min) * (h - m.t - m.b);
  const box = el("div", { className: "chart" }), lg = el("div", { className: "lgd", hidden: !slim }), g = svg("svg", { viewBox: `0 0 ${w} ${h}`, role: "img", "aria-label": label, tabindex: 0 }), tip = el("div", { className: "tip", hidden: true }), tab = el("div", { className: "tabv", hidden: true });
  const T = (px, py, t, a = "middle", c = "var(--ink-2)", b) => { const e = svg("text", { x: px, y: py, "text-anchor": a, "font-size": 14, "font-family": "var(--sans)" }); e.style.fill = c; if (b) e.setAttribute("font-weight", 600); e.textContent = t; return e; };
  const fx = x.fmt || (v => v), fy = y.fmt || (v => v);
  y.ticks.forEach(t => g.append(svg("line", { x1: m.l, x2: w - m.r, y1: Y(t), y2: Y(t), stroke: "var(--rule)" }), T(m.l - 8, Y(t) + 5, fy(t), "end"))); x.ticks.forEach(t => g.append(T(X(t), h - m.b + 20, fx(t)))); g.append(T((m.l + w - m.r) / 2, h - 6, x.label)); const yl = T(0, 0, y.label); yl.setAttribute("transform", `translate(13 ${(h - m.b + m.t) / 2}) rotate(-90)`); g.append(yl);
  const L = svg("g"), M = svg("g"), H = svg("g"); g.append(M, L, H); box.append(lg, g, tip, tab); const tb = el("button", { type: "button", className: "quiet tbt", textContent: "Show as table", onclick: () => { tab.hidden = !tab.hidden; tb.textContent = tab.hidden ? "Show as table" : "Hide the table"; } }); box.append(tb); host.append(box);
  let data = [], hi = -1;
  const hov = i => { const xs = data[0]?.pts.map(p => p[0]) || []; H.replaceChildren(); if (i < 0 || !xs.length) { tip.hidden = true; return; } hi = i; const v = xs[i]; H.append(svg("line", { x1: X(v), x2: X(v), y1: m.t, y2: h - m.b, stroke: "var(--ink-3)", "stroke-width": 1 })); data.forEach(s => s.pts[i] && H.append(svg("circle", { cx: X(s.pts[i][0]), cy: Y(clamp(s.pts[i][1], y.min, y.max)), r: 5, fill: s.color, stroke: "var(--card)", "stroke-width": 2 })));
    tip.innerHTML = `<b>${esc(x.label)} ${fx(v)}</b>` + data.filter(s => s.pts[i]).map(s => `<span><i style="background:${s.color}"></i>${esc(s.name)}<em>${fy(s.pts[i][1])}</em></span>`).join(""); tip.hidden = false; const r = g.getBoundingClientRect(), px = X(v) / w * r.width; tip.style.left = clamp(px + 14 > r.width - 190 ? px - 200 : px + 14, 0, r.width - 180) + "px"; };
  g.addEventListener("pointermove", e => { const r = g.getBoundingClientRect(), v = x.min + ((e.clientX - r.left) / r.width * w - m.l) / (w - m.l - m.r) * (x.max - x.min), xs = data[0]?.pts.map(p => p[0]) || []; let b = -1, d = 1e9; xs.forEach((q, i) => { if (Math.abs(q - v) < d) { d = Math.abs(q - v); b = i; } }); hov(b); }); g.addEventListener("pointerleave", () => hov(-1)); g.addEventListener("blur", () => hov(-1)); g.addEventListener("keydown", e => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d) { e.preventDefault(); hov(clamp(hi + d, 0, (data[0]?.pts.length || 1) - 1)); } });
  return { X, Y, g, layer: M, draw(series, marker) {
    data = series; L.replaceChildren(); lg.innerHTML = series.filter(s => s.name).map(s => `<span><i style="background:${s.color}"></i>${esc(s.name)}</span>`).join(""); const ends = [];
    series.forEach(s => { if (!s.pts.length) return; L.append(svg("path", { d: "M" + s.pts.map(p => `${X(p[0]).toFixed(1)} ${Y(clamp(p[1], y.min, y.max)).toFixed(1)}`).join("L"), fill: "none", stroke: s.color, "stroke-width": s.thin ? 1.4 : 2.4, "stroke-linejoin": "round", "stroke-linecap": "round", ...(s.dash ? { "stroke-dasharray": "2 6" } : {}) })); if (s.name && !slim) ends.push({ s, y: Y(clamp(s.pts.at(-1)[1], y.min, y.max)), x: X(s.pts.at(-1)[0]) }); });
    ends.sort((a, b) => a.y - b.y); for (let k = 0; k < 9; k++) ends.forEach((e, i) => { if (i && e.y - ends[i - 1].y < 16) { const o = (16 - e.y + ends[i - 1].y) / 2; e.y += o; ends[i - 1].y -= o; } });
    ends.forEach(e => { const r = X(x.max) + 10; L.append(svg("circle", { cx: r + 4, cy: e.y, r: 4.5, fill: e.s.color }), T(r + 14, e.y + 5, e.s.name, "start", "var(--ink)")); });
    M.replaceChildren(); if (marker != null) M.append(svg("line", { x1: X(marker), x2: X(marker), y1: m.t, y2: h - m.b, stroke: "var(--ink)", "stroke-width": 1.5 }));
    tab.innerHTML = `<table><thead><tr><th>${esc(x.label)}</th>${series.map(s => `<th>${esc(s.name)}</th>`).join("")}</tr></thead><tbody>${(series[0]?.pts || []).map((p, i) => `<tr><td>${fx(p[0])}</td>${series.map(s => `<td>${s.pts[i] ? fy(s.pts[i][1]) : ""}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
  } };
}
/* horizontal bars: [{name, v (0..1), color, ref, text}] */
export const bars = rows => `<div class="hb">${rows.map(r => `<div${r.on ? ' class="on"' : ""}><span>${r.name}</span><i><u style="width:${clamp(r.v, 0, 1) * 100}%;background:${r.color || "var(--p)"}"></u>${r.ref != null ? `<s style="left:${clamp(r.ref, 0, 1) * 100}%"></s>` : ""}</i><em>${r.text ?? Math.round(r.v * 100)}</em></div>`).join("")}</div>`;

/* ---- the frame */
export async function mount(id, host, { inline = false } = {}) {
  const [ix, m] = await Promise.all([load("index"), import(`./${id}.js`)]), [, title, , pil] = ix.labs.find(l => l[0] === id), solved = () => store.get("labs", {});
  const go = s => { const c = s.split(".")[0], h = /-/.test(s) || /^[ft]\d/.test(s) ? s : "s" + s; return `${base}read/${c}.html#${h}`; };
  const sec = el("section", { className: "lab" + (inline ? " in" : ""), "aria-label": "Experiment: " + title }); sec.dataset.p = pil;
  sec.innerHTML = `${inline ? `<header><h3>${esc(title)}</h3><a class="quiet" href="${base}labs/${id}.html">${icon("out")}Full page</a></header>` : ""}<div class="lc"><div class="lb"></div><aside><h4>Try this</h4><ol class="tasks">${m.tasks.map((t, i) => `<li data-t="${i + 1}"><span class="tk">${icon("check")}</span><div>${t.t}<p class="tw" hidden>${t.a}</p></div></li>`).join("")}</ol></aside></div>
  <div class="lf"><div><h4>In the survey</h4><ul>${m.facts.map(f => `<li><a href="${go(f.id)}" ${document.body.dataset.ch === f.id.split(".")[0] ? `data-jump="${/-/.test(f.id) ? f.id : "s" + f.id}"` : ""}>${f.id.split("-")[0]}</a><span>${f.t}</span></li>`).join("")}</ul></div><div><h4>What is simulated</h4><p>${m.note}</p></div></div>`;
  host.replaceChildren(sec); const mark = (n, first) => { const li = $(`[data-t="${n}"]`, sec); li.classList.add("ok"); $(".tw", li).hidden = false; if (first) li.classList.add("new"); };
  m.tasks.forEach((_, i) => solved()[`${id}.${i + 1}`] && mark(i + 1));
  const api = { inline, solve(n) { const k = `${id}.${n}`; if ($(`[data-t="${n}"]`, sec).classList.contains("ok")) return; store.put("labs", k, Date.now()); mark(n, true); } };
  await m.default($(".lb", sec), api); if (inline) sec.scrollIntoView({ block: "start", behavior: calm ? "auto" : "smooth" });
  return () => stopAll();
}
const own = document.getElementById("lab"); if (own) mount(own.dataset.lab, own);
