/* The library: one set of filters, four views (list, matrix, time, map) and a drawer for the selected work. */
import { $, $$, el, esc, icon, load, store, css, clamp, said, copy, toast, where } from "./core.js";
import { PIL, PNAME } from "./dots.js";

const [W, ix, G] = await Promise.all(["works", "index", "graph"].map(load));
const byId = new Map(W.map(w => [w.id, w])), secN = Object.fromEntries(ix.secs.map(s => [s[0], s[1]]));
const down = new Map(), up = new Map(), add = (m, a, b) => (m.get(a) || m.set(a, []).get(a)).push(b);
G.l.forEach(([a, b]) => { add(down, G.k[a], G.k[b]); add(up, G.k[b], G.k[a]); });
const nIn = k => up.get(k)?.length || 0, fold = s => String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
W.forEach(w => { w.f = fold([w.t, w.b, w.a, w.v, w.y, w.nm || ""].join(" ")); w.p = PIL(w.s); w.x = [...w.m].filter(m => m !== "M").sort().join("") + (w.m.includes("M") ? "M" : ""); });
const MN = { T: "text", A: "audio", V: "vision", P: "physiology", M: "music" }, PO = ["und", "gen", "uni", "int", "fnd"];
const venue = w => `${esc(w.v)}${String(w.v).includes(w.y) ? "" : " " + w.y}`, short = w => w.nm || w.t.split(/[:?]/)[0];

/* ---- state lives in the address, so that every view can be shared */
const F = { q: "", s: "", m: [], x: "", c: false, y: null, o: "new", v: "list", w: "" };
function fromHash() {
  const h = new URLSearchParams(location.hash.slice(1));
  F.q = h.get("q") || ""; F.s = h.get("s") || ""; F.m = (h.get("m") || "").split("").filter(Boolean); F.x = h.get("x") || ""; F.c = !!h.get("c"); F.o = h.get("o") || "new"; F.v = h.get("v") || "list"; F.w = h.get("w") || "";
  const y = (h.get("y") || "").split("-").map(Number); F.y = y.length === 2 && y[0] ? y : null;
}
function toHash() {
  const h = new URLSearchParams(); if (F.q) h.set("q", F.q); if (F.s) h.set("s", F.s); if (F.m.length) h.set("m", F.m.join("")); if (F.x) h.set("x", F.x); if (F.c) h.set("c", 1); if (F.y) h.set("y", F.y.join("-")); if (F.o !== "new") h.set("o", F.o); if (F.v !== "list") h.set("v", F.v); if (F.w) h.set("w", F.w);
  history.replaceState(null, "", String(h) ? "#" + h : location.pathname + location.search);
}
const pass = (w, year = true) => (!F.q || fold(F.q).split(/\s+/).every(t => w.f.includes(t))) && (!F.s || w.s === F.s || w.s.startsWith(F.s + ".")) && F.m.every(m => w.m.includes(m)) && (!F.x || w.x === F.x) && (!F.c || w.c) && (!year || !F.y || (w.y >= F.y[0] && w.y <= F.y[1]));
const out = $("#out"), drawer = $(".drawer"); let hits = [], view;

/* ---- the years, drawn as stacked bars that can be brushed */
const yc = $("#yr"), Y0 = Math.min(...W.map(w => w.y)), Y1 = Math.max(...W.map(w => w.y));
yc.tabIndex = 0; yc.setAttribute("role", "img");
function years() {
  const w = yc.parentNode.clientWidth, h = 86, d = Math.min(2, devicePixelRatio || 1), g = yc.getContext("2d"); yc.width = w * d; yc.height = h * d; yc.style.height = h + "px"; g.setTransform(d, 0, 0, d, 0, 0);
  const n = Y1 - Y0 + 1, bw = w / n, C = Object.fromEntries(PO.map(p => [p, css("--" + p)])), cnt = {}; W.forEach(o => { if (pass(o, false)) (cnt[o.y] ??= {})[o.p] = (cnt[o.y][o.p] || 0) + 1; });
  const mx = Math.max(4, ...Object.values(cnt).map(c => Object.values(c).reduce((a, b) => a + b, 0)));
  g.font = '14px "Survey Sans",sans-serif'; g.textAlign = "center";
  for (let y = Y0; y <= Y1; y++) { const inn = !F.y || (y >= F.y[0] && y <= F.y[1]); let b = h - 22; for (const p of PO) { const c = cnt[y]?.[p] || 0; if (!c) continue; const hh = Math.max(1.5, c / mx * (h - 28)); g.globalAlpha = inn ? .85 : .18; g.fillStyle = C[p]; g.fillRect((y - Y0) * bw + 1, b - hh, Math.max(1.5, bw - 2), hh); b -= hh; } g.globalAlpha = 1; if (y % 5 === 0 && (w > 640 || y % 10 === 0)) { g.fillStyle = css("--ink-3"); g.fillText(y, clamp((y - Y0 + .5) * bw, 18, w - 18), h - 5); } }
  g.fillStyle = css("--rule-2"); g.fillRect(0, h - 21, w, 1);
  yc.setAttribute("aria-label", `Works per year from ${Y0} to ${Y1}${F.y ? `, years ${F.y.join(" to ")} selected` : ""}. Arrow keys move the selection.`);
}
{
  const at = e => { const r = yc.getBoundingClientRect(); return clamp(Y0 + Math.floor((e.clientX - r.left) / r.width * (Y1 - Y0 + 1)), Y0, Y1); }; let a = null, moved = false;
  yc.onpointerdown = e => { a = at(e); moved = false; yc.setPointerCapture(e.pointerId); }; yc.onpointermove = e => { const y = at(e); yc.title = y; if (a == null) return; if (y !== a) moved = true; if (moved) { F.y = [Math.min(a, y), Math.max(a, y)]; upd(); } };
  yc.onpointerup = e => { if (a != null && !moved) { const y = at(e); F.y = F.y && F.y[0] === y && F.y[1] === y ? null : [y, y]; upd(); } a = null; };
  yc.onkeydown = e => { const s = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (!s) return; e.preventDefault(); const [p, q] = F.y || [2020, Y1]; F.y = e.shiftKey ? [p, clamp(q + s, p, Y1)] : [clamp(p + s, Y0, Y1), clamp(q + s, Y0, Y1)]; upd(); };
}

/* ---- list */
const row = w => `<article class="wk${w.id === F.w ? " on" : ""}" data-w="${w.id}" data-p="${w.p}"><div><h3><button type="button" data-open="${w.id}">${esc(w.t)}</button></h3><p>${esc(w.b)}, ${venue(w)}</p></div><p class="tg"><a href="${where(w.s)}"><i></i>${w.s} ${esc(secN[w.s] || "")}</a>${w.m.length ? `<span>${w.m.map(m => MN[m]).join(", ")}</span>` : ""}</p><p class="ln">${w.u ? `<a href="${esc(w.u)}" target="_blank" rel="noopener">Paper</a>` : ""}${w.c ? `<a href="${esc(w.c)}" target="_blank" rel="noopener">Code</a>` : ""}${nIn(w.id) ? `<span title="Works of the survey that cite it">cited by ${nIn(w.id)}</span>` : ""}</p></article>`;
let io;
function list() {
  const S = { new: (a, b) => b.y - a.y || a.t.localeCompare(b.t), cited: (a, b) => nIn(b.id) - nIn(a.id) || b.y - a.y, sec: (a, b) => a.s.localeCompare(b.s, "en", { numeric: true }) || a.y - b.y }, L = [...hits].sort(S[F.o] || S.new);
  out.innerHTML = `<div class="so">Order by <span class="seg">${[["new", "Newest"], ["cited", "Most cited here"], ["sec", "Section"]].map(([v, t]) => `<button type="button" data-o="${v}" aria-pressed="${F.o === v}">${t}</button>`).join("")}</span></div><div class="wks"></div><div class="end"></div>`;
  const box = $(".wks", out); let n = 0, head = null; const key = w => F.o === "sec" ? `${w.s.split(".")[0]} ${secN[w.s.split(".")[0]]}` : F.o === "new" ? String(w.y) : null;
  const more = () => { box.insertAdjacentHTML("beforeend", L.slice(n, n += 40).map(w => { const k = key(w), h = k && k !== head ? `<h2>${esc(k)}</h2>` : ""; head = k; return h + row(w); }).join("")); if (n >= L.length) io.disconnect(); };
  io?.disconnect(); io = new IntersectionObserver(e => e[0].isIntersecting && more(), { rootMargin: "700px" }); more(); if (n < L.length) io.observe($(".end", out)); if (!L.length) box.innerHTML = `<p class="none">No work matches all filters. Remove one of them, or search for a single word.</p>`;
}

/* ---- tasks against modalities */
const COL = [["T", "Text"], ["A", "Audio"], ["V", "Vision"], ["AT", "Text, audio"], ["TV", "Text, vision"], ["AV", "Audio, vision"], ["ATV", "Text, audio, vision"], ["P", "Physiology"], ["M", "Music"]];
const l2 = s => s.split(".").slice(0, 2).join("."), colOf = w => w.x.includes("P") ? "P" : w.x.includes("M") ? "M" : w.x;
function matrix() {
  const cnt = {}, tot = {}; hits.forEach(w => { if (!w.m.length || !/^[4-8]\./.test(w.s)) return; const r = l2(w.s), c = colOf(w); cnt[r + c] = (cnt[r + c] || 0) + 1; tot[r] = (tot[r] || 0) + 1; });
  const R = Object.keys(tot).sort((a, b) => a.localeCompare(b, "en", { numeric: true })), mx = Math.max(1, ...Object.values(cnt)); let ch = "";
  out.innerHTML = `<p class="hint">Each cell counts the works of a section by the modalities they study. Click a cell to list them. An empty cell is a combination without a work in the survey, which may be a gap or simply no sensible task.</p><div class="scr"><table class="mx"><thead><tr><th></th>${COL.map(c => `<th>${c[1]}</th>`).join("")}</tr></thead><tbody>${R.map(r => { const c0 = r.split(".")[0], h = c0 !== ch ? `<tr class="hd" data-p="${PIL(c0)}"><th colspan="${COL.length + 1}">${c0} ${esc(secN[c0])}</th></tr>` : ""; ch = c0; return h + `<tr data-p="${PIL(r)}"><th><a href="${where(r)}">${r} ${esc(secN[r] || "")}</a></th>${COL.map(([c, t]) => { const n = cnt[r + c] || 0; return `<td>${n ? `<button type="button" data-cell="${r}|${c}" style="background:color-mix(in srgb,var(--p) ${Math.round(8 + Math.sqrt(n / mx) * 74)}%,var(--card));${8 + Math.sqrt(n / mx) * 74 > 58 ? "color:var(--card)" : ""}" aria-label="${n} works, ${esc(secN[r])}, ${t}">${n}</button>` : `<span></span>`}</td>`; }).join("")}</tr>`; }).join("")}</tbody></table></div>`;
}

/* ---- topics over time */
const tip = el("div", { className: "wtip", hidden: true }); document.body.append(tip);
const showTip = (w, e) => { tip.innerHTML = `<b>${esc(w.t)}</b>${esc(w.b)}, ${venue(w)}`; tip.hidden = false; tip.style.left = clamp(e.clientX + 14, 8, innerWidth - tip.offsetWidth - 8) + "px"; tip.style.top = (e.clientY + 24 + tip.offsetHeight > innerHeight ? e.clientY - tip.offsetHeight - 12 : e.clientY + 18) + "px"; };
function time() {
  const w = out.clientWidth, sm = w < 760, lw = sm ? 0 : 290, N = 19, cw = (w - lw) / N, r = sm ? 2.7 : 4, step = r * 2 + 1.4, per = Math.max(2, Math.floor((cw - 5) / step)), col = y => (y < 2010 ? 0 : Math.min(y, 2027) - 2009), set = new Set(hits), T = {};
  W.forEach(o => { if (/^([2-9]|10)\./.test(o.s)) ((T[l2(o.s)] ??= {})[col(o.y)] ??= []).push(o); }); const R = Object.keys(T).sort((a, b) => a.localeCompare(b, "en", { numeric: true })); let y = 30, s = "", ch = "";
  const lab = i => (i ? (sm ? "’" + String(2009 + i).slice(2) : 2009 + i) : sm ? "<’10" : "to 2009");
  for (const k of R) {
    const c0 = k.split(".")[0], h = Math.max(...Object.values(T[k]).map(a => Math.ceil(a.length / per))) * step; if (c0 !== ch) { y += ch ? 12 : 0; ch = c0; } const H = Math.max(sm ? h + 24 : 30, h + 12); s += `<g data-p="${PIL(k)}"><line x1="0" x2="${w}" y1="${y}" y2="${y}" stroke="var(--rule)"/><a href="${where(k)}"><text x="0" y="${y + (sm ? 16 : H / 2 + 5)}" font-size="${sm ? 13.5 : 15}" style="fill:var(--ink-2)">${k} ${esc((secN[k] || "").length > 36 && !sm ? secN[k].slice(0, 34) + "…" : secN[k] || "")}</text></a>`;
    for (const [i, a] of Object.entries(T[k])) a.forEach((o, n) => { s += `<circle data-open="${o.id}" cx="${(lw + i * cw + cw / 2 + (n % per - (Math.min(per, a.length) - 1) / 2) * step).toFixed(1)}" cy="${(y + H - 7 - r - Math.floor(n / per) * step).toFixed(1)}" r="${r}" fill="var(--p)" opacity="${set.has(o) ? .86 : .1}"/>`; }); s += "</g>"; y += H;
  }
  const ax = Array.from({ length: N }, (_, i) => sm && i % 3 ? "" : `<text x="${lw + i * cw + cw / 2}" y="17" text-anchor="middle" font-size="${sm ? 12 : 14}" style="fill:var(--ink-3)">${lab(i)}</text>`).join("");
  out.innerHTML = `<p class="hint">Every row is a topic of the survey and every dot a work. Read along a row to see when a topic started and when it grew.</p><svg class="tl" viewBox="0 0 ${w} ${y + 8}" width="${w}" height="${y + 8}" font-family="var(--sans)">${ax}${s}</svg>`;
  const sv = $(".tl", out); sv.onpointermove = e => { const c = e.target.closest("circle"); c ? showTip(byId.get(c.dataset.open), e) : (tip.hidden = true); }; sv.onpointerleave = () => (tip.hidden = true);
}

/* ---- the map of citations */
const M = { z: 1, x: 0, y: 0, on: -1 }, gi = new Map(G.k.map((k, i) => [k, i])), GR = G.k.map(k => 3.2 + 1.25 * Math.sqrt(nIn(k))), NB = G.k.map(() => [[], []]); G.l.forEach(([a, b]) => { NB[a][0].push(b); NB[b][1].push(a); });
let paint = () => {}, seen = () => {}, mapRO;
function map() {
  out.innerHTML = `<p class="hint">Works stand in the year of their publication, and larger points are cited by more works of the survey. Choose a point: links to the left lead to what it builds on, links to the right to what builds on it.</p><div class="gm"><canvas tabindex="0" role="application" aria-label="Map of citations. Drag to move, use plus and minus to zoom."></canvas><div class="zb"><button type="button" class="icon" data-z="1.5" aria-label="Zoom in">${icon("plus")}</button><button type="button" class="icon" data-z=".667" aria-label="Zoom out">${icon("minus")}</button><button type="button" class="icon" data-z="0" aria-label="Whole map">${icon("reset")}</button></div></div><p class="lg">${PO.map(p => `<span data-p="${p}"><i></i>${PNAME[p]}</span>`).join("")}</p>`;
  const cv = $("canvas", out), g = cv.getContext("2d"), box = cv.parentNode, set = new Set(hits.map(w => w.id)), all = hits.length === W.length; let w, h, k0;
  const fit = () => { w = box.clientWidth; k0 = w / G.w; h = Math.max(w < 700 ? 480 : 540, Math.min(G.h * k0, innerHeight - 130)); if (w < 700) k0 = h / G.h; const d = Math.min(2, devicePixelRatio || 1); cv.width = w * d; cv.height = h * d; cv.style.height = h + "px"; cv.d = d; if (w < 700 && M.z === 1 && !M.x) M.x = w - G.w * k0; lim(); paint(); };
  const lim = () => { const K = k0 * M.z; M.x = clamp(M.x, Math.min(0, w - G.w * K) - 60 - (F.w && innerWidth > 640 ? 440 : 0), 60); M.y = clamp(M.y, Math.min(0, h - G.h * K) - 40, 40); };
  const zoom = (f, cx = w / 2, cy = h / 2) => { if (!f) { M.z = 1; M.x = M.y = 0; } else { const z = clamp(M.z * f, 1, 9), q = z / M.z; M.x = cx - (cx - M.x) * q; M.y = cy - (cy - M.y) * q; M.z = z; } lim(); paint(); };
  paint = () => {
    if (!cv.isConnected) return; const K = k0 * M.z, X = i => G.p[i][0] * K + M.x, Y = i => G.p[i][1] * K + M.y, C = Object.fromEntries(PO.map(p => [p, css("--" + p)])), sel = M.on >= 0 ? M.on : F.w && gi.has(F.w) ? gi.get(F.w) : -1, rs = Math.pow(K, .62) * (w < 700 ? 1.1 : 1.12), near = sel < 0 ? null : new Set([sel, ...NB[sel][0], ...NB[sel][1]]), P = G.k.map(k => byId.get(k).p);
    g.setTransform(cv.d, 0, 0, cv.d, 0, 0); g.clearRect(0, 0, w, h); g.font = '14px "Survey Sans",sans-serif'; g.textAlign = "left"; for (const [y, x] of G.yx) { const xx = x * K + M.x; if (xx < -40 || xx > w) continue; g.fillStyle = css("--rule"); g.fillRect(xx, 0, 1, h); }
    const link = (a, b) => { const x1 = X(a), y1 = Y(a), x2 = X(b), y2 = Y(b), m = (x1 + x2) / 2; g.moveTo(x1, y1); g.bezierCurveTo(m, y1, m, y2, x2, y2); };
    if (sel < 0) { g.beginPath(); G.l.forEach(([a, b]) => { if (all || (set.has(G.k[a]) && set.has(G.k[b]))) link(a, b); }); g.strokeStyle = css("--ink-2"); g.globalAlpha = all ? .055 : clamp(40 / hits.length, .06, .35); g.lineWidth = 1; g.stroke(); }
    else { g.globalAlpha = .55; g.lineWidth = 1.2; g.strokeStyle = css("--ink-3"); g.beginPath(); NB[sel][0].forEach(b => link(sel, b)); g.stroke(); g.strokeStyle = C[P[sel]]; g.beginPath(); NB[sel][1].forEach(b => link(b, sel)); g.stroke(); }
    G.k.forEach((k, i) => { const x = X(i), y = Y(i); if (x < -20 || y < -20 || x > w + 20 || y > h + 20) return; g.globalAlpha = near ? (near.has(i) ? 1 : .1) : set.has(k) ? .88 : .1; g.fillStyle = C[P[i]]; g.beginPath(); g.arc(x, y, Math.max(1.6, GR[i] * rs), 0, 7); g.fill(); }); g.globalAlpha = 1;
    if (sel >= 0) { g.strokeStyle = css("--ink"); g.lineWidth = 2.2; g.beginPath(); g.arc(X(sel), Y(sel), GR[sel] * rs + 3, 0, 7); g.stroke(); }
    const B = [], cand = G.k.map((_, i) => i).filter(i => near ? near.has(i) : set.has(G.k[i])).sort((a, b) => (b === sel) - (a === sel) || GR[b] - GR[a]).slice(0, near ? 60 : Math.round((w < 700 ? 16 : 34) * M.z * M.z)); g.font = '600 14px "Survey Sans",sans-serif'; g.lineJoin = "round";
    for (const i of cand) { const o = byId.get(G.k[i]); let t = short(o); if (t.length > 26) t = i === sel ? t.slice(0, 44) + (t.length > 44 ? "…" : "") : o.b.split(" ")[0] + " " + o.y; const tw = g.measureText(t).width, rr = GR[i] * rs, x = X(i), y = Y(i), pos = [[x + rr + 4, y - 7], [x - rr - 4 - tw, y - 7], [x - tw / 2, y - rr - 18], [x - tw / 2, y + rr + 3]].find(([a, b]) => a > 2 && a + tw < w - 2 && b > 20 && b < h - 16 && !B.some(q => a < q[2] + 4 && a + tw > q[0] - 4 && b < q[3] + 1 && b + 14 > q[1] - 1)); if (!pos) continue; B.push([pos[0], pos[1], pos[0] + tw, pos[1] + 14]); g.strokeStyle = css("--card"); g.lineWidth = 4; g.strokeText(t, pos[0], pos[1] + 12); g.fillStyle = css("--ink"); g.fillText(t, pos[0], pos[1] + 12); }
    g.font = '14px "Survey Sans",sans-serif'; g.fillStyle = css("--ink-3"); for (const [y, x] of G.yx) { const xx = x * K + M.x; if (xx > -30 && xx < w - 30) { g.strokeStyle = css("--card"); g.lineWidth = 5; g.strokeText(y, xx + 5, 14); g.fillText(y, xx + 5, 14); } }
  };
  seen = () => { const i = gi.get(F.w); if (i == null) return; const x = G.p[i][0] * k0 * M.z + M.x, r = innerWidth > 640 ? w - 440 : w; if (x > r * .75) M.x -= x - r * .45; if (x < 30) M.x += 60 - x; lim(); };
  const near = e => { const r = cv.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top, K = k0 * M.z; let b = -1, m = 14; G.p.forEach((p, i) => { const d = Math.hypot(p[0] * K + M.x - x, p[1] * K + M.y - y) - Math.min(8, GR[i] * K * .8); if (d < m) { m = d; b = i; } }); return b; };
  const pts = new Map(); let last, moved = 0, pinch;
  cv.onpointerdown = e => { cv.setPointerCapture(e.pointerId); pts.set(e.pointerId, [e.clientX, e.clientY]); last = [e.clientX, e.clientY]; moved = 0; pinch = null; };
  cv.onpointermove = e => { if (!pts.size) { const b = near(e); if (b !== M.on) { M.on = b; paint(); } b >= 0 ? showTip(byId.get(G.k[b]), e) : (tip.hidden = true); cv.style.cursor = b >= 0 ? "pointer" : "grab"; return; } if (!pts.has(e.pointerId)) return; pts.set(e.pointerId, [e.clientX, e.clientY]); tip.hidden = true;
    if (pts.size === 2) { const [a, b] = [...pts.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]), r = cv.getBoundingClientRect(); if (pinch) zoom(d / pinch, (a[0] + b[0]) / 2 - r.left, (a[1] + b[1]) / 2 - r.top); pinch = d; moved = 99; return; }
    const dx = e.clientX - last[0], dy = e.clientY - last[1]; moved += Math.abs(dx) + Math.abs(dy); last = [e.clientX, e.clientY]; if (moved > 5) { M.on = -1; M.x += dx; M.y += dy; lim(); paint(); } };
  cv.onpointerup = cv.onpointercancel = e => { pts.delete(e.pointerId); pinch = null; if (moved <= 5 && e.type === "pointerup") { const b = near(e); M.on = -1; tip.hidden = true; b >= 0 ? open(G.k[b]) : close(); paint(); } }; cv.onpointerleave = () => { M.on = -1; tip.hidden = true; paint(); };
  cv.onwheel = e => { if (!e.ctrlKey && !e.metaKey) return; e.preventDefault(); const r = cv.getBoundingClientRect(); zoom(Math.exp(-e.deltaY * .01), e.clientX - r.left, e.clientY - r.top); }; cv.onkeydown = e => { const m = { "+": 1.5, "=": 1.5, "-": .667, 0: 0 }[e.key], d = { ArrowLeft: [60, 0], ArrowRight: [-60, 0], ArrowUp: [0, 60], ArrowDown: [0, -60] }[e.key]; if (m != null) zoom(m); if (d) { e.preventDefault(); M.x += d[0]; M.y += d[1]; lim(); paint(); } };
  $(".zb", out).onclick = e => { const b = e.target.closest("[data-z]"); if (b) zoom(+b.dataset.z); }; mapRO?.disconnect(); mapRO = new ResizeObserver(() => { if (cv.isConnected && box.clientWidth !== w) fit(); }); mapRO.observe(box); fit();
}

/* ---- the selected work */
const mini = k => { const w = byId.get(k); return `<button type="button" data-open="${k}" data-p="${w.p}"><i></i><span>${esc(w.t)}<small>${esc(w.b)}, ${w.y}</small></span></button>`; };
const part = (t, L, note = "") => L.length ? `<section><h3>${t} <span>${L.length}</span></h3>${note}<div class="ml">${L.slice(0, 6).map(mini).join("")}</div>${L.length > 6 ? `<button type="button" class="quiet" data-all>Show all ${L.length}</button>` : ""}</section>` : "";
async function open(k, push = true) {
  const w = byId.get(k); if (!w) return; const first = !F.w; F.w = k; if (push) toHash();
  const a = down.get(k) || [], b = (up.get(k) || []).slice().sort((p, q) => byId.get(p).y - byId.get(q).y), A = new Set(a), rel = a.length ? [...down].filter(([j]) => j !== k).map(([j, c]) => { let s = 0; for (const x of c) if (A.has(x)) s += 1 / Math.log(3 + nIn(x)); return [j, s / Math.sqrt(c.length * a.length)]; }).filter(x => x[1] > .04).sort((p, q) => q[1] - p[1]).slice(0, 5).map(x => x[0]) : [], sv = store.get("works", {})[k];
  drawer.dataset.p = w.p; drawer.hidden = false; document.body.classList.add("dr");
  drawer.innerHTML = `<div class="dh"><a href="${where(w.s)}"><i></i>${w.s} ${esc(secN[w.s] || "")}</a><button type="button" class="icon" data-x aria-label="Close">${icon("close")}</button></div><h2 tabindex="-1">${esc(w.t)}</h2><p class="by">${esc(w.a)}</p><p class="by">${venue(w)}${w.m.length ? ` · ${w.m.map(m => MN[m]).join(", ")}` : ""}</p>
  <p class="rw">${[["u", "Paper"], ["c", "Code"], ["d", "Data"], ["h", "Models"], ["j", "Project"]].filter(([f]) => w[f]).map(([f, t]) => `<a class="btn small" href="${esc(w[f])}" target="_blank" rel="noopener">${icon("out")}${t}</a>`).join("")}<button type="button" class="btn small" data-save="${k}">${icon("mark")}${sv ? "Saved" : "Save"}</button><button type="button" class="btn small" data-bib="${k}">${icon("copy")}BibTeX</button></p>
  <section><h3>In the survey</h3><div class="where"></div></section>${part("It builds on", a.slice().sort((p, q) => nIn(q) - nIn(p)))}${part("Built on by", b)}${part("Close to it", rel, `<p class="sm">Works that share many references with it.</p>`)}<section><h3>My note</h3><textarea data-note="${k}" rows="3" placeholder="Kept in this browser">${esc(store.get("wn", {})[k] || "")}</textarea></section>`;
  said(k, $(".where", drawer)); drawer.scrollTop = 0; if (F.v === "map") { M.on = -1; seen(); paint(); } $$(".wk.on").forEach(x => x.classList.remove("on")); $(`.wk[data-w="${k}"]`)?.classList.add("on"); if (first || document.activeElement === document.body) $("h2", drawer).focus({ preventScroll: true });
}
function close() { if (!F.w) return; const k = F.w; F.w = ""; drawer.hidden = true; document.body.classList.remove("dr"); toHash(); $$(".wk.on").forEach(x => x.classList.remove("on")); $(`.wk[data-w="${k}"] h3 button`)?.focus({ preventScroll: true }); if (F.v === "map") { M.z === 1 && (M.x = 0); paint(); } }
drawer.addEventListener("change", e => { const t = e.target.closest("[data-note]"); if (t) { store.put("wn", t.dataset.note, t.value.trim() || null); toast("Note kept"); } });

/* ---- everything together */
const VIEWS = { list, matrix, time, map };
function upd() {
  hits = W.filter(w => pass(w)); $("#cnt").textContent = hits.length === W.length ? `${W.length} works` : `${hits.length} of ${W.length} works`; $("#clr").hidden = !(F.q || F.s || F.m.length || F.x || F.c || F.y);
  if ($("#q").value !== F.q) $("#q").value = F.q; $("#fs").value = F.s; $("#fc").checked = F.c; $$("#fm button").forEach(b => b.setAttribute("aria-pressed", F.m.includes(b.value))); $$("#vw button").forEach(b => b.setAttribute("aria-pressed", b.value === F.v));
  let ex = $("#fx"); if (F.x && !ex) { ex = el("button", { type: "button", id: "fx", className: "btn small", onclick: () => { F.x = ""; upd(); } }); $("#clr").before(ex); } if (ex) F.x ? (ex.innerHTML = `only ${COL.find(c => c[0] === F.x)?.[1].toLowerCase() || F.x}${icon("close")}`) : ex.remove();
  years(); toHash(); (VIEWS[F.v] || list)();
}
let t; $("#q").addEventListener("input", e => { clearTimeout(t); t = setTimeout(() => { F.q = e.target.value; upd(); }, 120); }); $("#fs").onchange = e => { F.s = e.target.value; upd(); }; $("#fc").onchange = e => { F.c = e.target.checked; upd(); };
$("#fm").onclick = e => { const b = e.target.closest("button"); if (b) { F.m = F.m.includes(b.value) ? F.m.filter(x => x !== b.value) : [...F.m, b.value]; upd(); } }; $("#vw").onclick = e => { const b = e.target.closest("button"); if (b) { F.v = b.value; tip.hidden = true; upd(); } }; $("#clr").onclick = () => { Object.assign(F, { q: "", s: "", m: [], x: "", c: false, y: null }); upd(); };
$("#xb").onclick = async () => { const B = await load("bib"), t = hits.map(w => B[w.id]).filter(Boolean).join("\n\n"), a = el("a", { href: URL.createObjectURL(new Blob([t], { type: "text/plain" })), download: "affective-computing.bib" }); a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); toast(`${hits.length} entries exported`); };
document.addEventListener("click", async e => {
  const o = e.target.closest("[data-open]"), c = e.target.closest("[data-cell]"), s = e.target.closest("[data-o]"), b = e.target.closest("[data-bib]"), al = e.target.closest("[data-all]");
  if (o) return open(o.dataset.open); if (e.target.closest("[data-x]")) return close(); if (s) { F.o = s.dataset.o; return upd(); } if (b) return copy((await load("bib"))[b.dataset.bib], "BibTeX copied"); if (al) { const T = $("h3", al.parentNode).firstChild.textContent.trim(), k = F.w, L = T === "It builds on" ? (down.get(k) || []) : (up.get(k) || []); $(".ml", al.parentNode).innerHTML = L.map(mini).join(""); al.remove(); return; }
  if (c) { const [r, x] = c.dataset.cell.split("|"); F.s = r; F.v = "list"; F.x = ["P", "M"].includes(x) ? "" : x; F.m = ["P", "M"].includes(x) ? [x] : []; upd(); scrollTo({ top: $(".lt").offsetTop - 90, behavior: "smooth" }); }
});
document.addEventListener("keydown", e => { if (e.key === "Escape" && !$("dialog[open]")) close(); });
document.addEventListener("theme", () => { years(); paint(); }); let rw = innerWidth; addEventListener("resize", () => { if (innerWidth !== rw) { rw = innerWidth; years(); if (F.v === "time") time(); } }); addEventListener("hashchange", () => { fromHash(); upd(); if (F.w) open(F.w, false); });
fromHash(); await document.fonts?.ready; upd(); if (F.w) open(F.w, false);
