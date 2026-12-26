/* The reader: contents, modes, works in the margin, questions, highlights, listening, figures and tables in full size. */
import { $, $$, base, el, esc, icon, store, toast, copy, works, workCard, openPop, closePop, jump, flash, clamp } from "./core.js";
const ch = document.body.dataset.ch, text = $(".text");

/* ---- modes */
const notes = { guided: "The full text with explanations, experiments, and questions.", text: "The text of the survey alone.", brief: "Definitions, findings, and the first sentence of each paragraph." };
$$("p", text).forEach(p => { if ($(".s", p) && !$(".s.key", p)) p.classList.add("nokey"); });
function mode(m, save = true) {
  const a = $$(".s").find(s => s.getBoundingClientRect().top > 80), y = a?.getBoundingClientRect().top;
  document.body.dataset.mode = m; $$(".modes [data-mode]").forEach(b => b.setAttribute("aria-pressed", b.dataset.mode === m)); $("[data-modenote]").textContent = notes[m];
  if (a && save && scrollY > 500) { const t = a.offsetParent ? a : a.closest("p") || a; scrollBy(0, t.getBoundingClientRect().top - y); }
  if (save) store.set("mode", m);
}
$$(".modes [data-mode]").forEach(b => (b.onclick = () => mode(b.dataset.mode)));
mode(store.get("mode", "guided"), false);

/* ---- contents, progress, works of the visible passage */
const heads = $$(".text h2[id], .text h3[id]"), toc = $(".toc"), items = new Map($$(".toc li").map(l => [l.dataset.s, l])), rail = $(".rail"), bar = $(".toc .prog i");
const paras = $$(".text p, .text .find-box, .text ul.b, .text figure").filter(p => $(".ct a[data-k]", p) || p.matches("p"));
let railKey = "";
function done() { const d = store.get("read", {}); items.forEach((l, s) => l.classList.toggle("done", !!d[s])); }
function track() {
  const mid = innerHeight * .4; let cur = null;
  for (const h of heads) if (h.getBoundingClientRect().top < mid) cur = h; else break;
  const s = cur?.id.slice(1);
  items.forEach((l, k) => { l.classList.toggle("here", k === s); if (l.matches(".l3")) l.classList.toggle("show", !!s && k.split(".").slice(0, 2).join(".") === s.split(".").slice(0, 2).join(".")); });
  const r = text.getBoundingClientRect(), pc = clamp((mid - r.top) / r.height, 0, 1); bar.style.width = pc * 100 + "%";
  if (rail.offsetParent) {
    const keys = []; for (const p of paras) { const b = p.getBoundingClientRect(); if (b.bottom < innerHeight * .16) continue; if (b.top > innerHeight * .72) break; $$(".ct a[data-k]", p).forEach(a => { const q = a.getBoundingClientRect(); if (q.top > innerHeight * .12 && q.top < innerHeight * .78) a.dataset.k.split(" ").forEach(k => keys.includes(k) || keys.push(k)); }); }
    const id = keys.join(); if (id !== railKey) { railKey = id; rail.innerHTML = keys.length ? `<h4>Works in this passage</h4>` + keys.slice(0, 11).map(k => works[k] ? `<button type="button" class="w" data-w="${k}"><span>${works[k].n}</span><span><b>${esc(works[k].t)}</b><small>${esc(works[k].b)}, ${works[k].y}</small></span></button>` : "").join("") + (keys.length > 11 ? `<p style="padding-top:9px;color:var(--ink-3)">and ${keys.length - 11} more</p>` : "") : ""; }
  }
  if (scrollY > 300) store.set("last", { ch, s: s || "", y: Math.round(pc * 100), t: document.title.split(" | ")[0] });
}
let tk; addEventListener("scroll", () => { if (!tk) tk = setTimeout(() => { tk = 0; track(); }, 110); }, { passive: true }); addEventListener("resize", track);
rail.addEventListener("click", e => { const b = e.target.closest("[data-w]"); if (b) openPop(b, workCard(b.dataset.w, works[b.dataset.w])); });
const secs = heads.map((h, i) => [h.id.slice(1), h, heads[i + 1]]), seen = {};
const so = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { const s = e.target.dataset.end; seen[s] = setTimeout(() => { if (!store.get("read", {})[s]) { store.put("read", s, Date.now()); done(); } }, 1500); } else clearTimeout(seen[e.target.dataset.end]); }));
secs.forEach(([s, h, n]) => { const m = el("i"); m.dataset.end = s; m.style.cssText = "display:block;height:1px"; n ? n.before(m) : $(".endc").before(m); so.observe(m); });
done(); track();
$$(".toc li a").forEach(a => (a.onclick = () => closeToc()));
const closeToc = () => { toc.classList.remove("sheet"); $(".scrim")?.remove(); };
$("[data-toc]")?.addEventListener("click", () => { toc.classList.add("sheet"); const s = el("div", { className: "scrim" }); s.style.cssText = "position:fixed;inset:0;background:rgba(24,32,41,.4);z-index:92"; s.onclick = closeToc; document.body.append(s); });

/* ---- questions */
function mark(q, i, save) {
  const a = +q.dataset.a, o = $$(".opt", q), w = $(".why", q); o.forEach((b, n) => { b.disabled = true; if (n === a) b.classList.add("ok"); else if (n === i) b.classList.add("bad"); });
  $("b", w).textContent = i === a ? "Right." : "Not quite."; w.hidden = false; if (save) store.put("quiz", q.dataset.q, i === a ? 1 : 0);
}
$$(".quiz .q").forEach(q => {
  $$(".opt", q).forEach((b, i) => (b.onclick = () => mark(q, i, true)));
  $("[data-show]", q).onclick = () => { const ids = $(".why", q).dataset.ids.split(" "); jump(ids[0]); ids.slice(1).forEach(i => { const t = document.getElementById(i); t && flash(t); }); };
});
$$("[data-go]").forEach(a => (a.onclick = e => { e.preventDefault(); jump(a.dataset.go); }));

/* ---- experiments inside the chapter */
$$(".labcard").forEach(c => ($("[data-start]", c).onclick = async e => {
  e.target.disabled = true; const h = el("div", { className: "labhost" }); c.after(h); new IntersectionObserver(v => document.body.classList.toggle("lb", v[0].isIntersecting)).observe(h);
  const m = await import("./labs/kit.js"); await m.mount(c.dataset.lab, h, { inline: true }); c.remove(); h.scrollIntoView({ block: "start", behavior: "smooth" });
}));

/* ---- highlights and notes on whole sentences */
const paint = () => { const h = store.get("hl", {}); $$(".s").forEach(s => { s.classList.toggle("hl", !!h[s.id]); s.classList.toggle("nt", !!h[s.id]?.n); if (h[s.id]?.n) s.title = h[s.id].n; else s.removeAttribute("title"); }); };
paint();
let sb; const clear = () => { sb?.remove(); sb = null; };
const picked = () => { const s = getSelection(); if (!s.rangeCount || s.isCollapsed) return []; const r = s.getRangeAt(0); if (!text.contains(r.commonAncestorContainer)) return []; return $$(".s").filter(x => r.intersectsNode(x) && s.containsNode(x, true)); };
const plainText = s => { const c = s.cloneNode(true); $$(".ct", c).forEach(x => x.remove()); return c.textContent.replace(/\s+/g, " ").replace(/ ([.,;:])/g, "$1").trim(); };
document.addEventListener("pointerup", e => {
  if (sb?.contains(e.target)) return; setTimeout(() => {
    clear(); const ss = picked(); if (!ss.length || String(getSelection()).trim().length < 3) return;
    const r = getSelection().getRangeAt(0).getBoundingClientRect(), on = ss.every(s => s.matches(".hl"));
    sb = el("div", { className: "selbar", html: `<button type="button" data-a="h">${icon("mark")}${on ? "Remove" : "Highlight"}</button><button type="button" data-a="n">${icon("note")}Note</button><button type="button" data-a="c">${icon("copy")}Quote</button><button type="button" data-a="l">${icon("link")}Link</button>` });
    document.body.append(sb); sb.style.left = clamp(r.left + r.width / 2 - sb.offsetWidth / 2, 10, innerWidth - sb.offsetWidth - 10) + "px"; sb.style.top = r.top + scrollY - 52 + "px";
    sb.onclick = ev => {
      const a = ev.target.closest("button")?.dataset.a; if (!a) return;
      const sec = ss[0].id.split("-")[0];
      if (a === "h") ss.forEach(s => store.put("hl", s.id, on ? null : { q: plainText(s), n: store.get("hl", {})[s.id]?.n || "", at: Date.now() }));
      if (a === "n") { noteFor(ss); return; }
      if (a === "c") copy(`“${ss.map(plainText).join(" ")}” (Fei and Li, Cross-Modal Affective Computing: A Panoramic Survey, 2026, Section ${sec})`, "Quote copied with its source");
      if (a === "l") copy(location.href.split("#")[0] + "#" + ss[0].id, "Link to the sentence copied");
      paint(); getSelection().removeAllRanges(); clear();
    };
  }, 10);
});
function noteFor(ss) {
  clear(); const id = ss[0].id, old = store.get("hl", {})[id];
  const d = el("dialog", { html: `<form method="dialog" style="padding:22px 24px;width:min(480px,86vw)"><h4 style="font-size:20px;margin-bottom:10px">Your note</h4><textarea rows="5" style="width:100%;padding:10px 12px;border:1px solid var(--rule-2);border-radius:8px;background:var(--paper)">${esc(old?.n || "")}</textarea><p style="display:flex;gap:10px;margin-top:14px"><button class="btn main small" value="ok">Save note</button><button class="btn small" value="">Cancel</button></p></form>` });
  document.body.append(d); d.showModal(); d.onclose = () => { if (d.returnValue === "ok") { const n = $("textarea", d).value.trim(); ss.forEach((s, i) => store.put("hl", s.id, { q: plainText(s), n: i ? store.get("hl", {})[s.id]?.n || "" : n, at: Date.now() })); paint(); toast("Saved in your notebook"); } d.remove(); getSelection().removeAllRanges(); };
}

/* ---- sortable tables, tables and figures in full size */
$$("figure.tab table").forEach(t => {
  const hr = $("thead tr:last-child", t); if (!hr || $("[rowspan]", t)) return; const cols = [...hr.children]; if (cols.some(c => c.colSpan > 1)) return;
  cols.forEach((h, i) => {
    if (!h.textContent.trim()) return; h.classList.add("sortable"); h.tabIndex = 0; h.title = "Sort";
    const go = () => {
      const up = h.getAttribute("aria-sort") === "descending", val = r => { const x = r.children[i]?.textContent.replace(/\[[\d, –]+\]/g, "").trim() || "", n = parseFloat(x.replace(/,/g, "").replace(/^(about|over|up to|more than)\s/i, "")); return /^\D*[\d.]/.test(x) && !isNaN(n) ? n : x.toLowerCase(); };
      cols.forEach(c => c.removeAttribute("aria-sort")); h.setAttribute("aria-sort", up ? "ascending" : "descending");
      $$("tbody", t).forEach(b => { const G = [[]]; [...b.rows].forEach(r => { if (r.matches(".g,.band")) G.push([r]); else G.at(-1).push(r); });
        G.forEach(g => { const hd = g[0]?.matches(".g,.band") ? [g.shift()] : []; g.sort((x, y) => { const a = val(x), c = val(y), na = typeof a === "number", nc = typeof c === "number"; return na && nc ? (up ? a - c : c - a) : na ? -1 : nc ? 1 : a === "–" ? 1 : c === "–" ? -1 : up ? String(c).localeCompare(a) : String(a).localeCompare(c); }); b.append(...hd, ...g); }); });
    }; h.onclick = go; h.onkeydown = e => { if (e.key === "Enter") go(); };
  });
});
const viewer = html => { const d = el("dialog", { className: "viewer", html }); document.body.append(d); d.showModal(); d.onclose = () => d.remove(); return d; };
$$("[data-full]").forEach(b => (b.onclick = () => { const f = b.closest("figure"), d = viewer(`<div class="tabw text" style="font-size:17px"><button class="btn small" style="position:sticky;left:0;margin-bottom:18px" data-x>${icon("close")}Close</button>${f.outerHTML.replace(/id="[^"]*"/, "")}</div>`); $("[data-full]", d)?.remove(); $("[data-x]", d).onclick = () => d.close(); }));
$$("[data-zoom]").forEach(b => (b.onclick = () => {
  const cap = $("figcaption", b.parentNode).innerHTML, d = viewer(`<div class="stage"><img alt="" src="${b.dataset.zoom}"></div><div class="vt"><p>${cap}</p><button class="icon" data-z="-" aria-label="Smaller">${icon("minus")}</button><button class="icon" data-z="+" aria-label="Larger">${icon("plus")}</button><button class="icon" data-x aria-label="Close">${icon("close")}</button></div>`);
  const st = $(".stage", d), im = $("img", d); let k = 1, x = 0, y = 0, min = 1; const W = +$("img", b).getAttribute("width"), H = +$("img", b).getAttribute("height"), set = () => (im.style.transform = `translate(${x}px,${y}px) scale(${k})`);
  im.width = W; const fit = () => { min = k = Math.min((innerWidth - 40) / W, (innerHeight - 130) / H); x = (innerWidth - W * k) / 2; y = (innerHeight - 90 - H * k) / 2; set(); }; fit();
  const zoom = (f, cx = innerWidth / 2, cy = innerHeight / 2) => { const n = clamp(k * f, min * .8, 3); x = cx - (cx - x) * n / k; y = cy - (cy - y) * n / k; k = n; set(); };
  st.onwheel = e => { e.preventDefault(); e.ctrlKey || !e.shiftKey && Math.abs(e.deltaY) > 0 ? zoom(Math.exp(-e.deltaY * .0022), e.clientX, e.clientY) : 0; };
  const P = new Map(); st.onpointerdown = e => { P.set(e.pointerId, e); st.setPointerCapture(e.pointerId); }; st.onpointerup = st.onpointercancel = e => P.delete(e.pointerId);
  st.onpointermove = e => { const o = P.get(e.pointerId); if (!o) return; if (P.size === 2) { const q = [...P.values()].find(p => p.pointerId !== e.pointerId), d0 = Math.hypot(o.clientX - q.clientX, o.clientY - q.clientY), d1 = Math.hypot(e.clientX - q.clientX, e.clientY - q.clientY); zoom(d1 / d0, (e.clientX + q.clientX) / 2, (e.clientY + q.clientY) / 2); } else { x += e.clientX - o.clientX; y += e.clientY - o.clientY; set(); } P.set(e.pointerId, e); };
  st.ondblclick = e => zoom(1.8, e.clientX, e.clientY); $$("[data-z]", d).forEach(z => (z.onclick = () => zoom(z.dataset.z === "+" ? 1.4 : 1 / 1.4))); $("[data-x]", d).onclick = () => d.close();
}));

/* ---- listening */
let q = [], pl;
function stop() { speechSynthesis.cancel(); $$(".speak").forEach(s => s.classList.remove("speak")); pl?.remove(); pl = null; q = []; }
function next() {
  $$(".speak").forEach(s => s.classList.remove("speak")); const s = q.shift(); if (!s) return stop();
  if (!s.offsetParent) return next(); s.classList.add("speak"); const r = s.getBoundingClientRect(); if (r.top < 90 || r.bottom > innerHeight - 90) s.scrollIntoView({ block: "center", behavior: "smooth" });
  const u = new SpeechSynthesisUtterance(plainText(s)); u.lang = "en-US"; u.rate = store.get("rate", 1); u.onend = () => pl && next(); speechSynthesis.speak(u);
}
export function listen(from) {
  if (!("speechSynthesis" in window)) return toast("This browser has no speech output"); stop(); const all = $$(".text .s"); const i = from ? all.indexOf(from) : all.findIndex(s => s.offsetParent && s.getBoundingClientRect().top > 90); q = all.slice(Math.max(0, i));
  pl = el("div", { className: "player", html: `<button class="icon" data-pp aria-label="Pause or continue">${icon("pause")}</button>Listening<span class="seg">${[.85, 1, 1.25].map(r => `<button type="button" value="${r}" aria-pressed="${store.get("rate", 1) == r}">${r}×</button>`).join("")}</span><button class="icon" data-x aria-label="Stop">${icon("close")}</button>` });
  document.body.append(pl); $("[data-x]", pl).onclick = stop; $("[data-pp]", pl).onclick = e => { const p = speechSynthesis.paused; p ? speechSynthesis.resume() : speechSynthesis.pause(); $("[data-pp]", pl).innerHTML = icon(p ? "pause" : "play"); };
  $$(".seg button", pl).forEach(b => (b.onclick = () => { store.set("rate", +b.value); $$(".seg button", pl).forEach(x => x.setAttribute("aria-pressed", x === b)); const c = $(".speak"); if (c) { q.unshift(c); const k = q; pl && (speechSynthesis.cancel(), (q = k)); } })); next();
}
addEventListener("pagehide", () => speechSynthesis?.cancel());
$$("[data-listen]").forEach(b => (b.onclick = () => (pl ? stop() : listen())));
$(".modes").append(el("button", { type: "button", className: "quiet", html: icon("sound") + "Listen", onclick: () => (pl ? stop() : listen()) }));

/* ---- arriving from a link */
if (location.hash) { const t = document.getElementById(decodeURIComponent(location.hash.slice(1))); if (t) setTimeout(() => { if (t.matches(".s")) { if (document.body.dataset.mode === "brief" && !t.matches(".key")) mode("guided"); t.scrollIntoView({ block: "center" }); flash(t); } else t.scrollIntoView(); }, 120); }
